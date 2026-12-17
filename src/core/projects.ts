import { addChild, nodeById, primaryParent } from './graph.ts';
import type { GraphNode, GraphState } from './model.ts';

export function managerFor(state: GraphState, goal: GraphNode, milestoneId: string) {
  return state.nodes.find(n => n.projectStep?.goalId === goal.id && n.projectStep.milestoneId === milestoneId
    && !n.remote && primaryParent(state, n.id) === goal.id);
}

export function projectTask(state: GraphState, goal: GraphNode, milestoneId: string) {
  const manager = managerFor(state, goal, milestoneId);
  const step = manager?.projectStep;
  if (!step?.taskId || step.decisionId !== goal.planning?.review?.decisionId) return;
  return state.agentTasks.find(task => task.id === step.taskId && task.requestedBy === manager!.id);
}

/** Preserve results only if the step, its prerequisites and the goal definition still match. */
export function syncManagers(state: GraphState, goal: GraphNode, previous = goal.planning?.review) {
  const review = goal.planning?.review;
  if (!review) return;
  const changed = new Set<string>();
  for (const step of review.plan.milestones) {
    const title = 'PM · ' + step.title;
    const manager = managerFor(state, goal, step.id) ?? addChild(state, goal.id, title, 'Projektmanager');
    const old = previous?.plan.milestones.find(m => m.id === step.id);
    const sameGoal = previous?.scope ? previous.scope === review.scope : previous?.input === review.input;
    const keep = previous && sameGoal && manager.projectStep?.decisionId === previous.decisionId
      && JSON.stringify(old) === JSON.stringify(step) && !step.dependsOn.some(id => changed.has(id));
    if (!keep) {
      changed.add(step.id);
      manager.title = title;
      manager.summary = step.role + ' · ' + step.outcome;
    }
    manager.projectStep = { goalId: goal.id, milestoneId: step.id, decisionId: review.decisionId,
      taskId: keep ? manager.projectStep?.taskId : undefined };
  }
}

export function projectFeedback(state: GraphState, goal: GraphNode) {
  return (goal.planning?.review?.plan.milestones ?? []).flatMap(step => {
    const task = projectTask(state, goal, step.id);
    if (!task?.report) return [];
    return [{ milestone: step.id, worker: nodeById(state, task.nodeId)?.title, status: task.status,
      result: task.report.summary.slice(0, 1000), evidence: task.report.evidence[0]?.title.slice(0, 500) }];
  });
}
