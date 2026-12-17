import { OWNER_ID, tr } from '../core/i18n.ts';
import { nodeById } from '../core/graph.ts';
import { projectTask } from '../core/projects.ts';
import type { ConceptPlan, GraphNode } from '../core/model.ts';
import type { Store } from '../ui/store.ts';

export function projectControls(store: Store, goal: GraphNode, step: ConceptPlan['milestones'][number]) {
  const box = document.createElement('div');
  box.className = 'project-step';
  const review = goal.planning?.review;
  const task = projectTask(store.state, goal, step.id);
  const info = document.createElement('small');
  box.append(info);
  if (task) {
    const worker = nodeById(store.state, task.nodeId);
    info.textContent = [worker?.title ?? task.nodeId, task.status, task.report?.summary].filter(Boolean).join(' · ');
    if (task.status !== 'fehlgeschlagen') return box;
  }
  if (!review || !goal.planning?.enabled || goal.planning.running || store.backend !== 'datei') return box;
  const waiting = step.dependsOn.filter(id => projectTask(store.state, goal, id)?.status !== 'fertig');
  if (waiting.length) {
    info.textContent = tr('Wartet auf ', 'Waiting for ') + waiting.join(', ');
    return box;
  }
  const select = document.createElement('select');
  select.setAttribute('aria-label', tr('Bot für ', 'Bot for ') + step.title);
  select.add(new Option(tr('Bot auswählen', 'Select bot'), ''));
  for (const bot of store.state.nodes) {
    if (bot.isBot && !bot.remote && bot.id !== OWNER_ID && !bot.projectStep) select.add(new Option(bot.title, bot.id));
  }
  const button = document.createElement('button');
  button.type = 'button';
  button.textContent = task ? tr('Erneut starten · 1 OK', 'Retry · 1 OK') : tr('Auftrag starten · 1 OK', 'Start task · 1 OK');
  button.disabled = true;
  select.onchange = () => { button.disabled = !select.value; };
  button.onclick = async () => {
    button.disabled = select.disabled = true;
    try {
      if (store.conflict || store.dirty) throw Error(tr('Bitte warte auf die Speicherung.', 'Wait for pending changes to save.'));
      const response = await fetch('/api/goals/assign', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ goalId: goal.id, decisionId: review.decisionId, milestoneId: step.id,
          workerId: select.value, previousTaskId: task?.id ?? null }),
      });
      const result = await response.json();
      if (!response.ok) throw Error(result.error);
      info.textContent = tr('Auftrag angenommen', 'Task accepted') + ' · ' + result.taskId;
    } catch (error) {
      info.textContent = (error as Error).message;
      button.disabled = select.disabled = false;
    }
  };
  box.append(select, button);
  return box;
}
