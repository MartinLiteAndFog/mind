import type { ConceptPlan, GoalPlanning } from './model.ts';

export const WEEK = 7 * 86400000;

export function reviewReason(planning: GoalPlanning, input: string, blockers: string, time: number) {
  if (!planning.enabled || planning.running) return null;
  if (planning.error && time < Date.parse(planning.error.retryAt)) return null;
  const last = planning.review;
  if (!last) return 'initial';
  if (last.blockers !== blockers) return 'blocker';
  if (last.input !== input) return 'goal';
  if (Date.parse(planning.requestedAt) > Date.parse(last.at)) return 'manual';
  return time >= Date.parse(last.next) ? 'weekly' : null;
}

/** Require a topological order so each dependency already exists and cycles are impossible. */
export function parseConcept(text: string): ConceptPlan {
  const raw = JSON.parse(text.trim().replace(/^\x60{3}(?:json)?\s*/i, '').replace(/\s*\x60{3}$/, ''));
  function required(value: unknown, limit: number) {
    if (typeof value !== 'string' || !value.trim() || value.length > limit) throw Error('Invalid plan field');
    return value.trim();
  }
  if (!Array.isArray(raw?.milestones) || !raw.milestones.length || raw.milestones.length > 20) throw Error('Invalid milestones');
  const ids = new Set<string>();
  const milestones: ConceptPlan['milestones'] = [];
  for (const step of raw.milestones) {
    const id = required(step?.id, 40);
    if (!/^[\w-]+$/.test(id) || ids.has(id) || !Array.isArray(step.dependsOn)
      || step.dependsOn.some((ref: string) => !ids.has(ref))
      || new Set(step.dependsOn).size !== step.dependsOn.length) throw Error('Invalid dependencies');
    milestones.push({ id, title: required(step.title, 180), outcome: required(step.outcome, 400),
      role: required(step.role, 120), dependsOn: step.dependsOn });
    ids.add(id);
  }
  return { approach: required(raw.approach, 1500), rationale: required(raw.rationale, 1500), milestones };
}
