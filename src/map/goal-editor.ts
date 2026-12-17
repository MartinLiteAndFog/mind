import { ancestors, nodeById, touch } from '../core/graph.ts';
import { getLang, OWNER_ID, tr } from '../core/i18n.ts';
import { now, type GraphNode, type GraphState } from '../core/model.ts';
import type { Store } from '../ui/store.ts';
import './goal-editor.css';

type GoalMetric = NonNullable<GraphNode['goalMetric']>;

/** A numeric target is optional: many goals (found a company, file a patent) are met by criteria, not by a number. */
export const hasTarget = (metric: GoalMetric) => typeof metric.target === 'number' && Number.isFinite(metric.target);

export function remainingDistance(metric: GoalMetric): number | null {
  if (!hasTarget(metric) || !metric.measurement) return null;
  const delta = metric.target! - metric.measurement.value;
  return Math.max(0, metric.direction === 'atMost' ? -delta : delta);
}

export function criteriaProgress(metric: GoalMetric) {
  const list = metric.criteria ?? [];
  return { done: list.filter(c => c.done).length, total: list.length };
}

/** Whole days from today to the deadline (negative = overdue), or null without a deadline. */
export function daysLeft(metric: GoalMetric, today = new Date()): number | null {
  if (!metric.deadline || !/^\d{4}-\d{2}-\d{2}$/.test(metric.deadline)) return null;
  const [y, m, d] = metric.deadline.split('-').map(Number);
  const start = Date.UTC(today.getFullYear(), today.getMonth(), today.getDate());
  return Math.round((Date.UTC(y, m - 1, d) - start) / 86_400_000);
}

export function deadlineText(metric: GoalMetric) {
  const days = daysLeft(metric);
  if (days === null) return '';
  const [y, m, d] = metric.deadline!.split('-').map(Number);
  const date = new Date(y, m - 1, d).toLocaleDateString(getLang(), { dateStyle: 'medium' });
  const rest = days > 1 ? tr(`noch ${days} Tage`, `${days} days left`)
    : days === 1 ? tr('morgen', 'tomorrow')
    : days === 0 ? tr('heute', 'today')
    : tr(`${-days} Tage überfällig`, `${-days} days overdue`);
  return date + ' · ' + rest;
}

/** Goal reached: all criteria met and, if there is a number, the target reached. */
export function goalReached(metric: GoalMetric) {
  const { done, total } = criteriaProgress(metric);
  const number = hasTarget(metric) ? remainingDistance(metric) === 0 : true;
  return number && (total ? done === total : hasTarget(metric));
}

export function goalSummary(state: GraphState, node: GraphNode, esc: (value: unknown) => string) {
  const metric = node.goalMetric;
  const edit = metric ? tr('Ziel bearbeiten', 'Edit goal') : tr('Ziel erfassen', 'Set goal');
  const button = `<button type="button" class="goal-action" data-a="edit-goal">${edit}</button>`;
  if (!metric) return button;
  const format = (value: number) => value.toLocaleString(getLang(), { maximumSignificantDigits: 15 }) + ' ' + esc(metric.unit ?? '');
  const distance = remainingDistance(metric);
  const bot = nodeById(state, metric.botId);
  const due = deadlineText(metric);
  const days = daysLeft(metric);
  const { done, total } = criteriaProgress(metric);
  const criteria = (metric.criteria ?? []).map((c, i) => `<li><label><input type="checkbox" data-a="goal-criterion" data-i="${i}"${c.done ? ' checked' : ''}> ${esc(c.text)}</label></li>`).join('');
  const options = (metric.options ?? []).map(o => `<li>${esc(o)}</li>`).join('');
  return `<section class="node-goal" aria-label="${tr('Ziel', 'Goal')}">
    <strong>${esc(node.mission?.goal)}</strong>
    <dl>${due ? `<dt>${tr('Deadline', 'Deadline')}</dt><dd${days !== null && days < 0 && !goalReached(metric) ? ' class="overdue"' : ''}>${esc(due)}</dd>` : ''}
    <dt>${tr('Zuständig', 'Responsible')}</dt><dd>${bot?.isBot && !bot.remote ? esc(bot.title) : tr('Bot neu zuordnen', 'Reassign bot')}</dd>
    ${hasTarget(metric) ? `<dt>${tr('Sollwert', 'Target')}</dt><dd>${metric.direction === 'atMost' ? '≤' : '≥'} ${format(metric.target!)}</dd>
    <dt>${tr('Istwert', 'Actual')}</dt><dd>${metric.measurement ? format(metric.measurement.value) : tr('Noch nicht gemessen', 'Not measured yet')}</dd>
    ${distance === null ? '' : `<dt>${tr('Zielentfernung', 'Remaining distance')}</dt><dd>${format(distance)}</dd>
    <dt>${tr('Beleg', 'Evidence')}</dt><dd>${esc(metric.measurement?.evidence)}</dd>`}` : ''}
    ${node.mission?.limits ? `<dt>${tr('Bedingungen', 'Conditions')}</dt><dd>${esc(node.mission.limits)}</dd>` : ''}</dl>
    ${total ? `<h4>${tr('Erfolgskriterien', 'Success criteria')} · ${done}/${total}</h4><ul class="goal-criteria">${criteria}</ul>`
      : node.mission?.success ? `<div>${esc(node.mission.success)}</div>` : ''}
    ${options ? `<h4>${tr('Optionen', 'Options')}</h4><ul class="goal-options">${options}</ul>` : ''}
    ${button}</section>`;
}

/** Tick a success criterion directly in the node window. */
export async function toggleCriterion(store: Store, id: string, index: number, done: boolean, redraw: () => void) {
  const node = nodeById(store.state, id);
  const item = node?.goalMetric?.criteria?.[index];
  if (!node || node.remote || !item || store.conflict) return redraw();
  const before = item.done;
  item.done = done;
  touch(store.state, id, 'goal', (done ? tr('Kriterium erfüllt: ', 'Criterion met: ') : tr('Kriterium wieder offen: ', 'Criterion reopened: ')) + item.text);
  store.dirty = true;
  if (!(await store.saveNow()) && store.backend === 'browser') { item.done = before; store.state.log.pop(); }
  redraw();
}

const goalVersion = (node: GraphNode) => JSON.stringify([node.mission, node.goalMetric]);
const lines = (text: string) => text.split('\n').map(l => l.replace(/^\s*[-•*]\s*/, '').trim()).filter(Boolean);

export function openGoalEditor(store: Store, id: string, redraw: () => void) {
  const node = nodeById(store.state, id);
  if (!node || node.remote) return;
  let version = goalVersion(node);
  const metric = node.goalMetric;
  const dialog = document.createElement('dialog');
  dialog.className = 'goal-editor';
  dialog.setAttribute('aria-labelledby', 'goal-editor-title');
  dialog.innerHTML = `<form>
    <h2 id="goal-editor-title">${metric ? tr('Ziel bearbeiten', 'Edit goal') : tr('Ziel erfassen', 'Set goal')}</h2>
    <label>${tr('Ziel', 'Goal')}<input name="goal" maxlength="1200" required></label>
    <label>${tr('Erfolgskriterien', 'Success criteria')} <small>${tr('eine Bedingung pro Zeile – woran erkennst du, dass es geschafft ist?', 'one per line – how do you know it is done?')}</small>
      <textarea name="criteria" maxlength="4000" rows="4" required></textarea></label>
    <div class="goal-fields two"><label>${tr('Deadline', 'Deadline')}<input name="deadline" type="date"></label>
    <label>${tr('Verantwortlicher Bot', 'Responsible bot')}<select name="botId" required></select></label></div>
    <label>${tr('Bedingungen & Grenzen', 'Conditions & limits')} <small>${tr('was gilt, was ist tabu, wovon hängt es ab', 'what applies, what is off-limits, dependencies')}</small>
      <textarea name="limits" maxlength="1200" rows="2"></textarea></label>
    <label>${tr('Optionen / Wege', 'Options / routes')} <small>${tr('eine pro Zeile', 'one per line')}</small>
      <textarea name="options" maxlength="4000" rows="3"></textarea></label>
    <details class="goal-number"><summary>${tr('Messbarer Zahlenwert (optional)', 'Measurable number (optional)')}</summary>
      <p><small>${tr('Nur wenn sich das Ziel sinnvoll zählen lässt, z. B. 10 Pilotkunden oder 50.000 € Förderung.', 'Only if the goal can sensibly be counted, e.g. 10 pilot customers or €50,000 funding.')}</small></p>
      <div class="goal-fields"><label>${tr('Richtung', 'Direction')}<select name="direction">
        <option value="atLeast">${tr('Mindestens', 'At least')}</option><option value="atMost">${tr('Höchstens', 'At most')}</option></select></label>
      <label>${tr('Sollwert', 'Target')}<input name="target" type="number" step="any"></label>
      <label>${tr('Einheit', 'Unit')}<input name="unit" maxlength="80"></label></div>
      <div class="goal-fields two"><label>${tr('Istwert', 'Actual value')}<input name="current" type="number" step="any"></label>
      <label>${tr('Beleg zum Istwert', 'Evidence for the actual value')}<input name="evidence" maxlength="1200"></label></div>
    </details>
    <p role="alert" hidden></p>
    <footer>${metric ? `<button type="button" data-remove>${tr('Ziel entfernen', 'Remove goal')}</button>` : ''}<span></span><button type="button" data-cancel>${tr('Abbrechen', 'Cancel')}</button><button type="submit">${tr('Speichern', 'Save')}</button></footer>
    </form>`;
  const form = dialog.querySelector('form')!;
  const field = (name: string) => form.elements.namedItem(name) as HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement;
  const bots = field('botId') as HTMLSelectElement;
  const available = store.state.nodes.filter(n => n.isBot && !n.remote);
  bots.add(new Option(available.length ? tr('Bot auswählen', 'Select a bot') : tr('Kein lokaler Bot vorhanden', 'No local bot available'), ''));
  for (const bot of available) bots.add(new Option(bot.title, bot.id));
  // Default: the node itself if it is a bot, else the nearest bot above it.
  const nearest = node.isBot ? id : ancestors(store.state, id).reverse().find(a => { const n = nodeById(store.state, a); return n?.isBot && !n.remote; }) ?? '';
  const criteria = metric?.criteria?.length ? metric.criteria.map(c => (c.done ? '✓ ' : '') + c.text).join('\n') : node.mission?.success ?? '';
  const values = {
    goal: node.mission?.goal, criteria, limits: node.mission?.limits, options: metric?.options?.join('\n'),
    botId: metric?.botId ?? nearest, deadline: metric?.deadline, direction: metric?.direction ?? 'atLeast',
    target: metric?.target, unit: metric?.unit, current: metric?.measurement?.value, evidence: metric?.measurement?.evidence,
  };
  for (const [name, value] of Object.entries(values)) field(name).value = String(value ?? '');
  if (metric && hasTarget(metric)) (form.querySelector('details') as HTMLDetailsElement).open = true;
  const alert = form.querySelector('p[role=alert]') as HTMLParagraphElement;
  const save = form.querySelector<HTMLButtonElement>('[type=submit]')!;
  const fail = (message: string) => { alert.textContent = message; alert.hidden = false; };
  form.querySelector<HTMLButtonElement>('[data-cancel]')!.onclick = () => dialog.close();

  const commit = async (apply: (latest: GraphNode) => void, label: string) => {
    const state = store.state;
    const latest = nodeById(state, id);
    if (!latest || latest.remote || goalVersion(latest) !== version || store.conflict) {
      return fail(tr('Der Knoten wurde geändert. Bitte öffne das Ziel erneut.', 'The node changed. Reopen the goal to edit the latest version.'));
    }
    const previous = { mission: latest.mission, goalMetric: latest.goalMetric, planning: latest.planning, lastWorkedAt: latest.lastWorkedAt };
    apply(latest);
    const nextVersion = goalVersion(latest);
    if (nextVersion !== version) touch(state, id, 'goal', label);
    save.disabled = true;
    try {
      store.dirty = true;
      const saved = await store.saveNow();
      if (!saved && store.backend === 'browser') {
        Object.assign(latest, previous);
        if (nextVersion !== version) state.log.pop();
        return fail(tr('Der Browser konnte das Ziel nicht speichern. Prüfe den freien Speicherplatz.', 'The browser could not save the goal. Check available storage.'));
      }
      if (!saved) {
        if (!store.conflict) version = nextVersion;
        return fail(tr('Speicherung nicht bestätigt. Bitte prüfe die Verbindung oder lade den Stand neu.', 'Save unconfirmed. Check the connection or reload the map.'));
      }
      dialog.close();
      redraw();
    } finally { save.disabled = false; }
  };

  const remove = form.querySelector<HTMLButtonElement>('[data-remove]');
  if (remove) remove.onclick = () => {
    if (!confirm(tr('Ziel dieses Knotens entfernen? Text und Kriterien gehen verloren.', 'Remove this goal? Text and criteria are lost.'))) return;
    void commit(latest => { delete latest.goalMetric; delete latest.planning; }, tr('Ziel entfernt', 'Goal removed'));
  };

  form.onsubmit = async event => {
    event.preventDefault();
    if (save.disabled) return;
    const value = (name: string) => field(name).value.trim();
    const bot = nodeById(store.state, value('botId'));
    if (!bot?.isBot || bot.remote) return fail(tr('Wähle einen verfügbaren lokalen Bot.', 'Choose an available local bot.'));
    const criteriaList = lines(value('criteria')).map(text => {
      const done = /^(✓|\[x\])\s*/i.test(text);
      return { text: text.replace(/^(✓|\[x\]|\[ \])\s*/i, ''), done };
    }).filter(c => c.text);
    if (!value('goal') || !criteriaList.length) return fail(tr('Ziel und mindestens ein Erfolgskriterium sind erforderlich.', 'Enter a goal and at least one success criterion.'));
    const deadline = value('deadline');
    if (deadline && !/^\d{4}-\d{2}-\d{2}$/.test(deadline)) return fail(tr('Bitte prüfe die Deadline.', 'Check the deadline.'));
    const numeric = value('target') !== '' || value('unit') !== '';
    const target = value('target') === '' ? undefined : Number(value('target'));
    const current = value('current') === '' ? null : Number(value('current'));
    const evidence = value('evidence');
    if (numeric && (target === undefined || !value('unit'))) return fail(tr('Für einen Zahlenwert brauchst du Sollwert und Einheit – oder lass beides leer.', 'A number needs a target and a unit – or leave both empty.'));
    if (!numeric && current !== null) return fail(tr('Ein Istwert braucht einen Sollwert.', 'An actual value needs a target.'));
    if ((current !== null) !== Boolean(evidence)) return fail(tr('Gib Istwert und Beleg zusammen an.', 'Enter an actual value and its evidence together.'));
    if ((target !== undefined && !Number.isFinite(target)) || (current !== null && !Number.isFinite(current))) return fail(tr('Bitte prüfe die Messwerte.', 'Check the measurement values.'));
    const goal = value('goal'), limits = value('limits');
    const success = criteriaList.map(c => c.text).join(' · ').slice(0, 1200);
    const options = lines(value('options'));
    await commit(latest => {
      if (latest.mission?.goal !== goal || latest.mission.success !== success || latest.mission.limits !== limits) {
        latest.mission = { ...latest.mission, goal, success, limits, by: OWNER_ID, at: now() };
      }
      latest.goalMetric = {
        botId: bot.id, criteria: criteriaList,
        ...(options.length ? { options } : {}),
        ...(deadline ? { deadline } : {}),
        ...(numeric ? { target, unit: value('unit'), direction: value('direction') === 'atMost' ? 'atMost' : 'atLeast' } : {}),
        measurement: numeric && current !== null ? { value: current, evidence } : null,
      };
    }, tr('Ziel aktualisiert', 'Goal updated'));
  };
  dialog.addEventListener('keydown', event => event.stopPropagation());
  dialog.addEventListener('close', () => dialog.remove(), { once: true });
  document.body.append(dialog);
  dialog.showModal();
}
