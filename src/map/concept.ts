import { getLang, tr } from '../core/i18n.ts';
import { now, type GraphNode } from '../core/model.ts';
import type { Store } from '../ui/store.ts';
import { projectControls } from './project-step.ts';

const date = (iso: string) => new Date(iso).toLocaleString(getLang(), { dateStyle: 'medium', timeStyle: 'short' });

export function conceptView(store: Store, node: GraphNode, available: boolean, redraw: () => void) {
  const box = document.createElement('details');
  box.className = 'concept';
  box.dataset.goal = node.id;
  const planning = node.planning;
  const last = planning?.review;
  const summary = document.createElement('summary');
  const status = !planning?.enabled ? tr('pausiert', 'paused')
    : !available ? tr('Bot fehlt', 'Missing bot')
    : planning.running ? tr('prüft …', 'reviewing …')
    : planning.error ? tr('Fehler', 'Error')
    : !last || planning.requestedAt > last.at ? tr('vorgemerkt', 'queued')
    : tr('Nächste Prüfung ', 'Next review ') + date(last.next);
  summary.textContent = tr('Konzept-Bot', 'Concept bot') + (planning ? ' · ' + status : '');
  box.append(summary);
  const line = (text: string) => {
    const p = document.createElement('p');
    p.textContent = text;
    box.append(p);
  };
  if (last) {
    line(date(last.at) + ' · ' + last.plan.approach);
    line(last.plan.rationale);
    const list = document.createElement('ol');
    for (const step of last.plan.milestones) {
      const item = document.createElement('li');
      const heading = document.createElement('strong');
      heading.textContent = step.id + ' · ' + step.title;
      const info = document.createElement('small');
      info.textContent = step.role + ' · ' + (step.dependsOn.length
        ? tr('nach ', 'after ') + step.dependsOn.join(', ') : tr('unabhängig', 'independent'));
      item.append(heading, info, document.createTextNode(step.outcome));
      item.append(projectControls(store, node, step));
      list.append(item);
    }
    box.append(list);
  }
  if (planning?.error) line(planning.error.message + ' · ' + tr('Erneute Prüfung ab ', 'Retry from ') + date(planning.error.retryAt));
  if (store.backend !== 'datei') {
    line(tr('Die Planung benötigt den lokalen Mind-Server.', 'Planning requires the local Mind server.'));
    return box;
  }
  line(tr('Claude Sonnet im Abo · 1 OK je Planung. Wöchentlich und bei Änderungen an Ziel, Messwert oder Blocker. Das Team ist ein Vorschlag.',
    'Claude Sonnet subscription · 1 OK per review. Weekly and on goal, measurement or blocker changes. Team roles are proposals.'));
  const control = (label: string, enable: boolean) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.textContent = label;
    button.onclick = async () => {
      const current = store.state.nodes.find(n => n.id === node.id);
      if (!current || current.remote || !current.goalMetric || store.conflict) return;
      const next = { ...current.planning, enabled: enable, requestedAt: now() };
      delete next.error;
      current.planning = next;
      box.querySelectorAll('button').forEach(b => b.disabled = true);
      store.dirty = true;
      if (await store.saveNow()) redraw();
      else {
        line(tr('Speicherung nicht bestätigt. Bitte neu laden.', 'Save unconfirmed. Please reload.'));
        box.querySelectorAll('button').forEach(b => b.disabled = false);
      }
    };
    box.append(button);
  };
  if (planning?.enabled) control(tr('Pausieren', 'Pause'), false);
  if (!available) line(tr('Ordne zuerst einen verfügbaren Bot zu.', 'Assign an available bot first.'));
  else if (!planning?.running) control(planning?.enabled ? tr('Jetzt prüfen', 'Review now') : tr('Planung aktivieren', 'Enable planning'), true);
  return box;
}
