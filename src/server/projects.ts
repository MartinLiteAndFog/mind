import { addDelegation, createTask, ingestReport } from '../core/agents.ts';
import { nodeById, touch } from '../core/graph.ts';
import { OWNER_ID } from '../core/i18n.ts';
import { okDay, type AgentTask, type GraphNode, type GraphState } from '../core/model.ts';
import { managerFor, projectTask, syncManagers } from '../core/projects.ts';
import { hiddenFor, okLeft, runs, startRun, type RunInfo } from './bots.ts';
import { readState, writeState } from './store.ts';

interface Assignment {
  goalId: string;
  decisionId: string;
  milestoneId: string;
  workerId: string;
  previousTaskId: string | null;
}

type Result = Pick<RunInfo, 'status' | 'model' | 'reply' | 'error'> & { runtime: string };

function recordResult(state: GraphState, task: AgentTask, result: Result) {
  if (task.status !== 'läuft') return;
  const manager = nodeById(state, task.requestedBy);
  const worker = nodeById(state, task.nodeId);
  const reply = result.reply?.trim() ?? '';
  const evidence = reply.match(/^(?:BELEG|EVIDENCE):[ \t]*(.+)$/im)?.[1]?.trim();
  const blocker = reply.match(/^BLOCKER:[ \t]*(.+)$/im)?.[1]?.trim() || worker?.blocker?.text;
  const done = result.status === 'fertig' && !!evidence && !blocker && !!worker && !worker.remote;
  const summary = (blocker || result.error || reply || 'Kein Ergebnis').slice(0, 3000);
  ingestReport(state, {
    taskId: task.id, nodeId: task.nodeId, status: done ? 'fertig' : 'fehlgeschlagen',
    provider: result.runtime, model: result.model, summary: !done && !blocker && !evidence ? 'Ohne Beleg · ' + summary : summary,
    usedConfig: {}, evidence: evidence ? [{ title: evidence.slice(0, 500) }] : [],
  }, 'thread:' + task.id);
  if (!manager || manager.projectStep?.taskId !== task.id) return;
  manager.summary = task.report!.summary;
  const goal = nodeById(state, manager.projectStep.goalId);
  if (!goal || manager.projectStep.decisionId !== goal.planning?.review?.decisionId) return;
  touch(state, goal.id, 'project', manager.title + ' · ' + task.status, task.id);
  if (!done && goal.planning.enabled) {
    goal.planning.requestedAt = new Date(Math.max(Date.now(), Date.parse(goal.planning.review.at) + 1)).toISOString();
    delete goal.planning.error;
  }
}

/** Recover a saved reply after a restart. Never re-launch a possibly completed action. */
export function recoverProjectTasks(state: GraphState) {
  let changed = false;
  for (const task of state.agentTasks) {
    if (task.status !== 'läuft' || nodeById(state, task.requestedBy)?.projectStep?.taskId !== task.id) continue;
    if ([...runs.values()].some(run => run.threadId === task.id && run.status === 'läuft')) continue;
    const message = state.botMessages.find(m => m.threadId === task.id && m.from === task.nodeId
      && m.to === task.requestedBy && (m.kind === 'antwort' || m.kind === 'fehler'));
    if (!message && Date.now() - Date.parse(task.createdAt) < 3600000) continue;
    recordResult(state, task, { status: message?.kind === 'antwort' ? 'fertig' : 'fehlgeschlagen',
      runtime: message?.runtime ?? 'unknown', model: task.profile.model, reply: message?.text,
      error: message ? undefined : 'Lauf unterbrochen. Ergebnis vor erneutem Start prüfen.' });
    changed = true;
  }
  return changed;
}

async function execute(task: AgentTask, run: typeof startRun) {
  let result: Result;
  try {
    result = await run({ nodeId: task.nodeId, from: task.requestedBy, threadId: task.id,
      text: task.instruction, depth: 1, via: 'bot', edgeId: null }, true);
  } catch {
    result = { status: 'fehlgeschlagen', runtime: 'unknown', model: task.profile.model, error: 'Bot-Start fehlgeschlagen' };
  }
  const state: GraphState = readState();
  const latest = state.agentTasks.find(t => t.id === task.id);
  if (!latest || latest.status !== 'läuft') return;
  recordResult(state, latest, result);
  if (!writeState(state, state.revision).ok) throw Error('Project report revision conflict');
}

export function assignProject(input: Assignment, isCurrent: (s: GraphState, goal: GraphNode) => boolean, run = startRun) {
  const state: GraphState = readState();
  const goal = nodeById(state, input.goalId);
  const review = goal?.planning?.review;
  const step = review?.plan.milestones.find(m => m.id === input.milestoneId);
  if (!goal?.goalMetric || !step || !review || input.decisionId !== review.decisionId || !goal.planning?.enabled
    || goal.planning.running || !isCurrent(state, goal)) throw Error('Plan pausiert, veraltet oder in Prüfung.');
  const owner = nodeById(state, OWNER_ID);
  const worker = nodeById(state, input.workerId);
  if (!owner || okLeft(state, OWNER_ID) < 1) throw Error('Kein OK mehr verfügbar.');
  if (!worker?.isBot || worker.remote || worker.id === OWNER_ID || worker.projectStep
    || hiddenFor(state, worker.id, goal.id) || hiddenFor(state, goal.id, worker.id)) throw Error('Bot nicht verfügbar oder privater Bereich.');
  if (worker.blocker || goal.blocker || nodeById(state, goal.goalMetric.botId)?.blocker) throw Error('Zuerst Blocker klären.');
  const prior = projectTask(state, goal, step.id);
  if ((prior?.id ?? null) !== input.previousTaskId || (prior && prior.status !== 'fehlgeschlagen')) throw Error('Auftrag bereits vergeben oder geändert.');
  const prerequisites = step.dependsOn.map(id => {
    const task = projectTask(state, goal, id);
    if (task?.status !== 'fertig' || !task.report?.evidence.length) throw Error('Voraussetzung offen: ' + id);
    return { id, summary: task.report.summary.slice(0, 800), evidence: task.report.evidence[0].title };
  });
  syncManagers(state, goal);
  const manager = managerFor(state, goal, step.id)!;
  // Owner approval is scoped to this assignment. Keep the delegation out of persisted permissions.
  const scoped = { ...state, delegations: [...state.delegations] };
  const error = addDelegation(scoped, manager.id, worker.id);
  if (error) throw Error(error);
  const instruction = `Bearbeite ausschließlich dieses Zwischenziel innerhalb deiner bestehenden Rechte.
1. Prüfe Voraussetzungen und Grenzen. 2. Erarbeite das Ergebnis. 3. Prüfe das Abnahmekriterium und melde das Ergebnis zurück.
Keine weiteren Delegationen, externen Aktionen oder neuen Rechte. Bei Abweichungen oder Hindernissen antworte mit einer eigenen Zeile BLOCKER: <Grund>. Bei Erfolg liefere eine eigene Zeile BELEG: <prüfbare Fundstelle und Ergebnis>.
Projektdaten: ${JSON.stringify({ goal: goal.mission?.goal, limits: goal.mission?.limits, step, prerequisites })}`;
  const task = createTask(scoped, { nodeId: worker.id, requestedBy: manager.id, instruction, requestedConfig: {} });
  if (typeof task === 'string') throw Error(task);
  task.status = 'läuft';
  manager.projectStep!.taskId = task.id;
  manager.summary = step.outcome + ' · ' + worker.title;
  const day = okDay();
  owner.okUsed = { day, n: (owner.okUsed?.day === day ? owner.okUsed.n : 0) + 1 };
  if (!writeState(state, state.revision).ok) throw Error('Stand geändert. Bitte erneut prüfen.');
  return { taskId: task.id, finished: execute(task, run) };
}
