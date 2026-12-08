import { CHANCELLOR_ID } from '../core/chancellor.ts';
// The audience protocol: what the owner answered each planet, kept where the antechamber (Admissio, node `vorzimmer`) finds it.
// One file per day under data/nodes/vorzimmer/audienzen/YYYY-MM-DD.md, only ever appended to. The text is built from
// state.botMessages (the spoken turns are stored there anyway), so the audience page only says who stood in front and when.
// Leaving a planet also leaves a quiet note at its node – no run is started: the bot reads it on its next run and decides
// itself what becomes of its blocker (lift it, give it to its chief, or keep it).
import { appendFileSync, existsSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';
import { OWNER_ID, OWNER } from '../core/i18n.ts';
import { nodeById, ancestors, touch } from '../core/graph.ts';
import { now, type GraphState } from '../core/model.ts';
import { logEvent } from './daylog.ts';

export interface Segment {
  /** the node in front (null = the Optio had the word) */ nodeId: string | null;
  /** the bot that answered for it */ bot: string;
  /** the matter as it was presented */ matter?: string;
  /** ISO times of the segment */ since: string; until?: string;
  /** how the owner left it */ how: 'weiter' | 'zurück' | 'ende' | 'nachgetragen';
}
export const AUDIENZ_DIR = 'audienzen';
const pad = (n: number) => String(n).padStart(2, '0');
const localDay = (d: Date) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
const hm = (iso: string) => { const d = new Date(iso); return `${pad(d.getHours())}:${pad(d.getMinutes())}`; };
/** the notes the audience and the talk panel hang onto spoken text are not part of what the owner said */
const spoken = (t: string) => t.replace(/\n\[(Gesprächsmodus|Gesprächsstil|Audienz)[^\]]*\]\s*$/g, '').replace(/\n\[(Gesprächsmodus|Gesprächsstil|Audienz)[^\]]*\]/g, '').trim();
const reply = (t: string) => {
  const x = t.replace(/\n*\s*(Bei OK werde ich|On OK I will)[^\n]*$/i, '').replace(/\s+/g, ' ').trim();
  if (/^Fehler: Von dir abgebrochen/.test(x)) return '(unterbrochen, keine Antwort)';
  return x.length > 420 ? x.slice(0, 417).replace(/\s+\S*$/, '') + ' …' : x;
};
const quote = (t: string) => t.split('\n').map((l) => `> ${l}`).join('\n');

/** The markdown section of one segment, and how many answers the owner gave in it. */
export function segmentText(s: GraphState, seg: Segment): { text: string; answers: number } {
  const until = seg.until ?? now(), inWin = (at: string) => at >= seg.since && at <= until;
  const msgs = s.botMessages.filter((m) => inWin(m.at) && ((m.from === OWNER_ID && m.to === seg.bot && m.via === 'stimme') || (m.from === seg.bot && m.to === OWNER_ID)))
    .filter((m) => !seg.nodeId || seg.nodeId === seg.bot || !m.about || m.about === seg.nodeId)
    .sort((a, b) => a.at.localeCompare(b.at));
  const answers = msgs.filter((m) => m.from === OWNER_ID).length;
  const n = seg.nodeId ? nodeById(s, seg.nodeId) : null, botNode = nodeById(s, seg.bot), botTitle = (seg.bot === CHANCELLOR_ID ? botNode?.agentProfile?.name : undefined) || botNode?.title || seg.bot;
  const title = seg.nodeId ? n?.title ?? seg.nodeId : botTitle;
  const path = seg.nodeId ? ancestors(s, seg.nodeId).slice(1).map((x) => nodeById(s, x)?.title ?? x).join(' › ') : '';
  const lines: string[] = [`## ${hm(seg.since)}–${hm(until)} · ${title}`];
  if (path || (seg.nodeId && seg.bot !== seg.nodeId)) lines.push(`Bereich: ${path || '–'}${seg.nodeId && seg.bot !== seg.nodeId ? ` · es antwortet ${botTitle}` : ''}`);
  if (seg.nodeId) lines.push('', `**Anliegen:** ${seg.matter?.trim() || '(ohne Text)'}`);
  lines.push('', answers ? `**Gespräch** (${OWNER()} im Wortlaut, ${botTitle} gekürzt):` : `**Gespräch:** ${OWNER()} hat nichts gesagt.`);
  for (const m of msgs) lines.push(m.from === OWNER_ID ? `\n${hm(m.at)} **${OWNER()}:**\n${quote(spoken(m.text))}` : `\n${hm(m.at)} ${botTitle}: ${reply(m.text)}`);
  if (seg.nodeId) {
    const lifted = s.log.some((l) => l.nodeId === seg.nodeId && inWin(l.at) && /Blocker (aufgehoben|cleared)/.test(l.text));
    const decided = s.log.filter((l) => l.nodeId === seg.nodeId && inWin(l.at) && /: (Entscheidung|Korrektur|Annahme) – /.test(l.text)).map((l) => l.text.replace(/^[^:]+: /, ''));
    const still = !!n?.blocker;
    const how = seg.how === 'weiter' ? `${OWNER()} ist weitergegangen` : seg.how === 'zurück' ? `${OWNER()} ist zurückgegangen` : seg.how === 'ende' ? `${OWNER()} hat die Audienz beendet` : `nachgetragen aus den gespeicherten Gesprächen (wie ${OWNER()} weitergegangen ist, ist nicht festgehalten)`;
    lines.push('', `**Ausgang:** ${how}. ${lifted && !still ? 'Der Bot hat den Blocker im Gespräch aufgehoben.' : still ? 'Der Blocker steht noch – der Bot entscheidet beim nächsten Lauf selbst (aufheben, an den Chef geben oder offen lassen).' : 'Kein Blocker mehr offen.'}`);
    for (const d of decided) lines.push(`- festgehalten: ${d.length > 300 ? d.slice(0, 297) + ' …' : d}`);
  }
  return { text: lines.join('\n') + '\n', answers };
}

/** Append text to the protocol of the day the segment started on. */
export function appendProtocol(nodesDir: string, since: string, text: string): string {
  const dir = join(nodesDir, 'vorzimmer', AUDIENZ_DIR); mkdirSync(dir, { recursive: true });
  const d = new Date(since), file = join(dir, `${localDay(d)}.md`);
  if (!existsSync(file)) appendFileSync(file, `# Audienzen am ${d.toLocaleDateString('de-DE', { day: 'numeric', month: 'long', year: 'numeric' })}\n\nProtokoll der Audienzen: je Planet das Anliegen, ${OWNER()}s Antworten im Wortlaut und der Ausgang. Wird nur angehängt, nie überschrieben.\n\n`);
  appendFileSync(file, text + '\n');
  return file;
}

/** The owner leaves a planet (or the Optio): protocol, a quiet note at the node, the blocker marked as heard. */
export function recordSegment(s: GraphState, seg: Segment, nodesDir: string, opts: { first?: boolean } = {}): { file: string; answers: number } {
  const sec = segmentText(s, seg);
  const head = opts.first ? `---\n\n### Audienz ab ${hm(seg.since)}\n\n` : '';
  // an Optio segment without a word from the owner is not worth a line
  if (!seg.nodeId && !sec.answers) return { file: head ? appendProtocol(nodesDir, seg.since, head.trimEnd()) : '', answers: 0 };
  const file = appendProtocol(nodesDir, seg.since, head + sec.text);
  if (seg.nodeId && seg.how !== 'nachgetragen') {
    const n = nodeById(s, seg.nodeId);
    if (n?.blocker) n.blocker.heardAt = now();
    const note = `Audienz: ${OWNER()} ist weitergegangen, das Thema ist für ihn beendet${sec.answers ? ` (${sec.answers} Antwort${sec.answers === 1 ? '' : 'en'}, im Wortlaut in vorzimmer/${AUDIENZ_DIR})` : ', ohne etwas dazu zu sagen'}.${n?.blocker ? ' Entscheide selbst, was aus dem Blocker wird: aufheben (dg unblock), an deinen Chef geben (dg request) oder stehen lassen, wenn er wirklich nur ihm vorbehalten ist.' : ''}`;
    touch(s, seg.nodeId, 'audienz', note);
    if (seg.bot !== seg.nodeId && nodeById(s, seg.bot)) touch(s, seg.bot, 'audienz', `${note} (zu ${n?.title ?? seg.nodeId})`);
  }
  logEvent({ type: 'audienz', node: seg.nodeId, bot: seg.bot, how: seg.how, answers: sec.answers });
  return { file, answers: sec.answers };
}
