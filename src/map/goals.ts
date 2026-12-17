import { getLang, OWNER_ID, tr } from '../core/i18n.ts';
import type { GraphNode } from '../core/model.ts';
import type { Store } from '../ui/store.ts';
import { criteriaProgress, daysLeft, deadlineText, goalReached, hasTarget, openGoalEditor, remainingDistance } from './goal-editor.ts';
import './goals.css';
import { conceptView } from './concept.ts';

const panel = document.createElement('main');
panel.id = 'goals';
panel.hidden = true;
document.getElementById('map')!.after(panel);
let lastContent = '';

function element<K extends keyof HTMLElementTagNameMap>(tag: K, text: string) {
  const item = document.createElement(tag);
  item.textContent = text;
  return item;
}

export function renderGoals(store: Store, visible: boolean, focus: (id: string) => void) {
  panel.hidden = !visible;
  if (!visible) return;
  const nodes = store.state.nodes;
  // Keep the user's selection and keyboard focus during unrelated bot updates.
  const signature = JSON.stringify([getLang(), store.state.agentTasks.map(t => [t.id, t.status, t.updatedAt]), nodes.map(n => [
    n.id, n.title, n.type, n.isBot, !!n.remote, n.goalMetric, n.mission?.goal, n.mission?.success, n.planning, n.projectStep,
  ])]);
  if (lastContent === signature) return;
  const expanded = new Set([...panel.querySelectorAll<HTMLDetailsElement>('details[open]')].map(d => d.dataset.goal));
  const bots = new Map(nodes.filter(n => n.isBot && !n.remote).map(n => [n.id, n]));
  const groups = new Map<string, GraphNode[]>();
  const candidates: GraphNode[] = [];
  for (const node of nodes) {
    if (node.remote) continue;
    if (!node.goalMetric) {
      if (node.id !== OWNER_ID && node.type !== 'Person' && !node.projectStep) candidates.push(node);
      continue;
    }
    const key = bots.has(node.goalMetric.botId) ? node.goalMetric.botId : '';
    const group = groups.get(key) ?? [];
    group.push(node);
    groups.set(key, group);
  }

  const edit = (id: string) => openGoalEditor(store, id, () => renderGoals(store, true, focus));
  const header = element('header', '');
  header.append(element('h1', 'Goals'));
  if (candidates.length) {
    const select = element('select', '');
    const prompt = tr('Ziel für Knoten erfassen …', 'Set a goal for a node …');
    select.setAttribute('aria-label', prompt);
    select.add(new Option(prompt, ''));
    candidates.sort((a, b) => a.title.localeCompare(b.title, getLang()));
    for (const node of candidates) select.add(new Option(node.title, node.id));
    select.onchange = () => {
      const id = select.value;
      select.value = '';
      if (id) edit(id);
    };
    header.append(select);
  }
  const content = element('div', '');
  content.append(header);
  if (!groups.size) content.append(element('p', tr('Noch keine Ziele erfasst.', 'No goals yet.')));

  const numbers = new Intl.NumberFormat(getLang(), { maximumSignificantDigits: 15 });
  for (const [botId, goals] of groups) {
    const section = element('section', '');
    const bot = bots.get(botId);
    section.append(element('h2', bot?.title ?? tr('Bot neu zuordnen', 'Reassign bot')));
    goals.sort((a, b) => (a.goalMetric!.deadline ?? '9999').localeCompare(b.goalMetric!.deadline ?? '9999'));
    for (const node of goals) {
      const metric = node.goalMetric!;
      const distance = remainingDistance(metric);
      const format = (n: number) => numbers.format(n) + ' ' + (metric.unit ?? '');
      const row = element('article', '');
      const title = element('button', node.mission?.goal || node.title);
      title.title = tr('Knoten fokussieren', 'Focus node');
      title.onclick = () => focus(node.id);
      const description = element('div', '');
      description.append(title, element('small', node.title));
      row.append(description);
      const stats = element('dl', '');
      const add = (label: string, value: string) => {
        const pair = element('div', '');
        pair.append(element('dt', label), element('dd', value));
        stats.append(pair);
      };
      const due = deadlineText(metric);
      const days = daysLeft(metric);
      add(tr('Deadline', 'Deadline'), due || '—');
      if (days !== null && days < 0 && !goalReached(metric)) stats.firstElementChild!.classList.add('overdue');
      const { done, total } = criteriaProgress(metric);
      add(tr('Kriterien erfüllt', 'Criteria met'), total ? `${done} / ${total}` : '—');
      if (hasTarget(metric)) add(tr('Soll · Ist', 'Target · actual'), (metric.direction === 'atMost' ? '≤ ' : '≥ ') + format(metric.target!)
        + ' · ' + (metric.measurement ? format(metric.measurement.value) : tr('offen', 'open')) + (distance ? ' (' + tr('fehlt ', 'missing ') + format(distance) + ')' : ''));
      else add(tr('Optionen', 'Options'), metric.options?.length ? String(metric.options.length) : '—');
      if (goalReached(metric)) stats.classList.add('reached');
      const action = element('button', tr('Bearbeiten', 'Edit'));
      action.setAttribute('aria-label', tr('Ziel bearbeiten', 'Edit goal') + ' · ' + node.title);
      action.onclick = () => edit(node.id);
      const concept = conceptView(store, node, !!bot, () => renderGoals(store, !panel.hidden, focus));
      concept.open = expanded.has(node.id);
      row.append(stats, action, concept);
      section.append(row);
    }
    content.append(section);
  }
  panel.replaceChildren(content);
  lastContent = signature;
}
