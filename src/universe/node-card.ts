// Node set card: one statement on first sight (the audience "matter" layout), everything else behind one Details button.
// Layout: kind line · title · path · statement box · best strategy (Quant area) · meta line · Details → tabs.
import { tr } from '../core/i18n.ts';
import { locale } from './lang.ts';
import type { BestEntry, GraphNode } from '../core/model.ts';
import type { Body, Universe } from './model.ts';

type El = HTMLElement;
const el = (tag: string, cls: string, text?: string) => { const e = document.createElement(tag); e.className = cls; if (text !== undefined) e.textContent = text; return e; };
const day = (iso?: string | null) => { if (!iso) return ''; const d = new Date(iso); return Number.isNaN(+d) ? '' : d.toLocaleDateString(locale(), { day: 'numeric', month: 'long', year: 'numeric' }); };
const num = (n: number | undefined, d = 0) => n === undefined ? '–' : n.toLocaleString(locale(), { maximumFractionDigits: d });

// which tab is open stays across re-renders (the card is rebuilt on every state update)
let openFor = '', openTab = '';

/** Best strategy seen from this node: its own, else the nearest one below, else the nearest one above. */
function bestFor(u: Universe, b: Body): { e: BestEntry; runners: BestEntry[]; from: GraphNode } | null {
  const own = b.node.best; if (own?.top) return { e: own.top, runners: own.runners ?? [], from: b.node };
  let level = b.children.slice();
  for (let depth = 0; depth < 4 && level.length; depth++) {
    const next: number[] = [];
    for (const i of level) { const c = u.bodies[i]; if (!c) continue; if (c.node.best?.top) return { e: c.node.best.top, runners: c.node.best.runners ?? [], from: c.node }; next.push(...c.children); }
    level = next;
  }
  for (let i = b.path.length - 2; i >= 0; i--) { const a = u.bodies[u.byId.get(b.path[i].id) ?? -1]; if (a?.node.best?.top) return { e: a.node.best.top, runners: a.node.best.runners ?? [], from: a.node }; }
  return null;
}

function bestStrip(best: NonNullable<ReturnType<typeof bestFor>>): El {
  // standing information: one quiet line; the figures live in Details
  const e = best.e, box = el('div', 'nc-best');
  box.append(el('span', 'nc-best-label', tr('Beste Strategie', 'Best strategy')), el('span', 'nc-best-name', e.name));
  if (e.profitEur !== undefined) box.append(el('b', e.profitEur >= 0 ? 'up' : 'down', (e.profitEur >= 0 ? '+' : '') + num(e.profitEur) + ' ' + (e.unit ?? '€')));
  return box;
}

const items = (list: string[], sign: string) => {
  const ul = el('ul', 'nc-list');
  for (const raw of list) {
    const [finding, todo] = raw.split('→').map((x) => x.trim());
    const li = el('li', ''); li.append(el('span', 'nc-sign', sign), el('span', 'nc-finding', finding));
    if (todo) li.append(el('span', 'nc-todo', todo));
    ul.append(li);
  }
  return ul;
};

export interface NodeCardInput {
  u: Universe; b: Body; kind: string; running: boolean;
  path: El | null; blockers: Node[]; runs: Node[]; link: El; close: El;
  go: (id: string) => void;
}

export function nodeCard({ u, b, kind, running, path, blockers, runs, link, close, go }: NodeCardInput): Node[] {
  const n = b.node, own = n.blocker;
  if (openFor !== b.id) { openFor = b.id; openTab = ''; }
  const parts: Node[] = [close, el('div', 'nc-kind' + (running ? ' running' : ''), kind.split(' · ').filter((x, i, all) => all.findIndex((y) => y.toLowerCase() === x.toLowerCase()) === i).join(' · ')), el('h2', 'nc-title', n.title)];
  if (path) { path.classList.add('nc-path'); parts.push(path); }

  // the one statement: what is asked of the owner, else the next step, else what this node is
  const say = el('div', 'nc-say');
  let meta = '';
  if (own) {
    const full = (own.question?.trim() || own.text).replace(/^Anfrage:\s*/i, ''), cut = full.search(/\s(Empfehlung|Recommendation):\s/i);
    say.classList.add('ask'); say.append(el('span', 'nc-say-label', tr('Anliegen', 'Matter')), document.createTextNode(cut > 0 ? full.slice(0, cut) : full));
    const rec = own.recommendation?.trim() || (cut > 0 ? full.slice(cut).replace(/^\s(Empfehlung|Recommendation):\s*/i, '') : '');
    if (rec) say.append(el('span', 'nc-rec', rec));
    meta = [day(own.at) && tr('seit ', 'since ') + day(own.at), own.by && tr('gemeldet von ', 'reported by ') + own.by].filter(Boolean).join(' · ');
  } else if (n.okNext?.text && !/^(nichts|nothing|-|–|keine?)\.?$/i.test(n.okNext.text.trim())) {
    say.append(el('span', 'nc-say-label', tr('Nächster Schritt', 'Next step')), document.createTextNode(n.okNext.text));
    meta = [day(n.okNext.at) && tr('seit ', 'since ') + day(n.okNext.at), n.okNext.by && tr('von ', 'by ') + n.okNext.by].filter(Boolean).join(' · ');
  } else if (n.summary) {
    const s = n.summary.trim(), cut = s.search(/(?<=[.!?])\s/);
    say.append(document.createTextNode(cut > 40 && cut < 240 ? s.slice(0, cut) : s.length > 240 ? s.slice(0, 240).trimEnd() + ' …' : s));
    meta = day(n.lastWorkedAt) ? tr('zuletzt bearbeitet ', 'last worked on ') + day(n.lastWorkedAt) : '';
  }
  if (say.childNodes.length) parts.push(say);
  parts.push(...runs);

  const best = bestFor(u, b);
  if (best) parts.push(bestStrip(best));
  if (meta) parts.push(el('div', 'nc-meta', meta));

  // everything else: one button, tabs inside
  const orbit = blockers.filter((x) => !(x instanceof HTMLElement && x.classList.contains('blocker') && !x.classList.contains('soft')));
  const tabs: { id: string; label: string; count?: number; tone?: string; body: () => Node }[] = [];
  const pos = n.todos?.pos ?? [], neg = n.todos?.neg ?? [], open = n.openPoints ?? [];
  if (pos.length) tabs.push({ id: 'plus', label: tr('Plus', 'Plus'), count: pos.length, tone: 'up', body: () => items(pos, '+') });
  if (neg.length) tabs.push({ id: 'minus', label: tr('Minus', 'Minus'), count: neg.length, tone: 'down', body: () => items(neg, '−') });
  if (open.length) tabs.push({ id: 'open', label: tr('Offen', 'Open'), count: open.length, body: () => items(open, '·') });
  if (orbit.length) tabs.push({ id: 'orbit', label: tr('Anliegen im Orbit', 'Matters in orbit'), count: orbit.length, tone: 'down', body: () => { const d = el('div', 'nc-orbit'); d.append(...orbit); return d; } });
  if (best) tabs.push({ id: 'strategy', label: tr('Strategie', 'Strategy'), count: 1 + best.runners.length, body: () => {
    const d = el('div', 'nc-runners'), e = best.e, money = (r: BestEntry) => r.profitEur === undefined ? '–' : (r.profitEur >= 0 ? '+' : '') + num(r.profitEur) + ' ' + (r.unit ?? '€');
    [e, ...best.runners].forEach((r, i) => { const row = el('div', 'nc-runner'); row.append(el('span', 'nc-rank', String(i + 1)), el('span', 'nc-runner-name', r.name), el('b', r.profitEur !== undefined && r.profitEur < 0 ? 'down' : 'up', money(r))); d.append(row); });
    d.append(el('p', 'nc-basis', [`Sharpe ${num(e.sharpe, 2)}`, tr('Rückgang ', 'Drawdown ') + (e.maxDdPct === undefined ? '–' : num(Math.abs(e.maxDdPct), 1) + ' %'), tr('Vorwärtstest ', 'Forward test ') + (e.forward === 'ja' ? tr('bestätigt', 'confirmed') : e.forward === 'nein' ? tr('nein', 'no') : tr('offen', 'open'))].join(' · ')));
    if (best.from.id !== b.id) { const src = el('button', 'nc-best-src', tr('Wertung von ', 'Ranking from ') + best.from.title) as HTMLButtonElement; src.type = 'button'; src.onclick = () => go(best.from.id); d.append(src); }
    if (e.basis) d.append(el('p', 'nc-basis', tr('Grundlage Platz 1: ', 'Basis of place 1: ') + e.basis));
    return d; } });
  if (n.summary && (own || n.okNext?.text || n.summary.length > 240)) tabs.push({ id: 'about', label: tr('Überblick', 'Overview'), body: () => el('p', 'nc-about', n.summary) });
  if (b.children.length) tabs.push({ id: 'kids', label: tr('Orbit', 'Orbit'), count: b.children.length, body: () => { const d = el('div', 'nc-kids'); for (const i of b.children.slice(0, 40)) { const c = u.bodies[i]; if (!c) continue; const k = el('button', 'nc-kid' + (c.blockIn ? ' ask' : ''), c.node.title) as HTMLButtonElement; k.type = 'button'; k.onclick = () => go(c.id); d.append(k); } d.append(el('div', 'nc-meta', tr(`${b.desc} insgesamt`, `${b.desc} in total`))); return d; } });

  const foot = el('div', 'nc-foot');
  if (tabs.length) {
    const more = el('button', 'nc-more', '') as HTMLButtonElement; more.type = 'button';
    const panel = el('div', 'nc-panel'), bar = el('div', 'nc-tabs'), pane = el('div', 'nc-pane');
    bar.setAttribute('role', 'tablist'); panel.append(bar, pane);
    const draw = () => {
      const isOpen = !!openTab && tabs.some((t) => t.id === openTab);
      more.setAttribute('aria-expanded', String(isOpen)); more.classList.toggle('on', isOpen);
      more.replaceChildren(el('span', '', tr('Details', 'Details')), el('span', 'nc-caret', ''));
      panel.hidden = !isOpen; if (!isOpen) return;
      bar.replaceChildren(...tabs.map((t) => { const tb = el('button', 'nc-tab' + (t.id === openTab ? ' on' : '') + (t.tone ? ' ' + t.tone : '')) as HTMLButtonElement; tb.type = 'button'; tb.setAttribute('role', 'tab'); tb.setAttribute('aria-selected', String(t.id === openTab)); tb.append(document.createTextNode(t.label)); if (t.count !== undefined) tb.append(el('i', '', String(t.count))); tb.onclick = () => { openTab = t.id; draw(); }; return tb; }));
      pane.replaceChildren(tabs.find((t) => t.id === openTab)!.body());
    };
    more.onclick = () => { openTab = openTab ? '' : tabs[0].id; draw(); if (openTab) requestAnimationFrame(() => panel.scrollIntoView({ block: 'nearest', behavior: 'smooth' })); };
    draw();
    foot.append(more, link);
    parts.push(foot, panel);
  } else { foot.append(link); parts.push(foot); }
  return parts;
}
