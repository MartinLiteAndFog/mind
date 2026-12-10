import { answerOf } from '../core/answer.ts';
import { addressesChancellor, CHANCELLOR_ID, CHANCELLOR_NAMES } from '../core/chancellor.ts';
// The audience: the owner does not fly to the planets, the planets come to him. One after the other steps out of its
// orbit, comes to the front and fills the view while its matter is shown; those still waiting stand smaller behind it,
// so one sees who is next and how many. After the decision it goes back to its orbit and the next one steps forward.
//
// Two ways in:
//   the showing (universe.html#audienz-demo, or window.universeAudienz.start()): reads the bodies that carry a blocker,
//     oldest first, writes nothing, starts no bot, says nothing.
//   the real audience (the button "Audienz", universe.html#audienz, or window.universeAudienz.start(true)): a talk without
//     clicking or reading. The Optio (node `planer`) opens and closes it; each planet states its matter in the voice of its
//     own bot (/api/tts); the owner answers by voice (/api/stt) and the answer goes to that bot (/api/bot/run, via 'stimme',
//     always as a turn in a talk); its reply is read out. "Weiter", "der Nächste bitte", "zurück", "noch mal", "Ende" lead
//     through it and never go to a bot; "Optio, …" asks the Optio instead. Nothing is decided here: a blocker is lifted only
//     by the bot itself.
//
// Strict turns: the microphone is open only while the owner has the turn ("Du bist dran"). While a voice comes out of the
// speakers, while a bot thinks and while speech is being recognised it is closed, so nothing hears itself; the space bar
// (or the button) interrupts on purpose. Leaving a planet writes the protocol for the antechamber and a quiet note at its
// node (/api/audienz, no run): the bot decides itself what becomes of its blocker.
//
// Showing: a bot can put files from its node folder in front of the owner – named at its blocker (dg block --zeige …) or
// in a reply as a line "[zeige: <path>]" or as a link into data/nodes/<id>/…. Shown in a window over the audience.
//
// How: after the world has placed its bodies for this picture, place() moves the ones in the audience to a spot in
// front of the camera – the real bodies with their own surface, not copies. The camera itself stays where it is.
import * as THREE from 'three';
import type { Universe } from './model.ts';
import { voiceInput } from './voice-input.ts';
import { getLang, tr } from '../core/i18n.ts';
import { locale } from './lang.ts';

export interface AudienzFrame {
  /** ms */ now: number; dt: number; u: Universe; /** positions xyz per body, changed in place */ P: Float32Array;
  /** radius per body, world units */ size: ArrayLike<number>; camera: THREE.PerspectiveCamera; /** is this a world with a sky? */ on: boolean;
  /** the surface of each body, ten numbers each; the first is below 0 where a body has none of its own */ looks: Float32Array;
}
interface Blocker { text?: string; at?: string; by?: string; changedAt?: string; question?: string; recommendation?: string; reserve?: string; show?: string[]; heardAt?: string; kind?: 'entscheidung' | 'handarbeit'; answer?: string }
/** where a body stands in the audience: x, y as parts of half the picture height (y up), r its radius in the same measure */
interface Spot { x: number; y: number; r: number }
interface Guest { id: string; /** 0 = on its orbit, 1 = on its spot */ w: number; spot: Spot; to: Spot; in: boolean }
/** a file a bot wants to show: node folder and the path inside it */
interface Shown { node: string; path: string }

const CSS = `
.aud { position: fixed; inset: 0; z-index: 6; pointer-events: none; font: inherit; color: #f1f4fa; }
.aud[hidden] { display: none; }
#labels { transition: opacity .6s ease; } body.aud-on #labels { opacity: 0; }   /* the names of the galaxy step back, they would lie across the planet */
.aud-veil { position: absolute; inset: 0; background: linear-gradient(90deg, rgba(4,6,12,.15) 0%, rgba(4,6,12,.35) 45%, rgba(4,6,12,.82) 100%); opacity: 0; transition: opacity .8s ease; }
.aud.on .aud-veil { opacity: 1; }
.aud-text { position: absolute; right: clamp(16px, 5vw, 72px); top: 50%; width: min(440px, 42vw); transform: translateY(-46%); opacity: 0; transition: opacity .5s ease, transform .5s ease; }
.aud-text.show { opacity: 1; transform: translateY(-50%); }
.aud-count { font-size: 12px; letter-spacing: .22em; text-transform: uppercase; opacity: .7; }
.aud-title { margin: 6px 0 10px; font-size: clamp(26px, 3.4vw, 44px); line-height: 1.08; font-weight: 600; letter-spacing: .01em; overflow-wrap: anywhere; text-shadow: 0 2px 18px rgba(0,0,0,.7); }
.aud-path { font-size: 12px; opacity: .65; margin-bottom: 12px; }
.aud-body { font-size: clamp(16px, 1.55vw, 20px); line-height: 1.45; max-height: 44vh; overflow: auto; pointer-events: auto; padding: 14px 16px; border-radius: 14px; background: rgba(10,13,22,.55); border: 1px solid rgba(214,226,255,.16); backdrop-filter: blur(10px); -webkit-backdrop-filter: blur(10px); white-space: pre-wrap; overflow-wrap: anywhere; }
.aud-body .aud-rec { display: block; margin-top: 8px; font-size: .88em; opacity: .85; }
.aud-body .aud-res { display: block; margin-top: 6px; font-size: .78em; opacity: .65; }
.aud-files { display: flex; flex-wrap: wrap; gap: 6px; margin-top: 8px; pointer-events: auto; }
.aud-file { height: 26px; padding: 0 10px; border-radius: 13px; border: 1px solid rgba(214,226,255,.25); background: rgba(24,30,44,.6); color: inherit; font: inherit; font-size: 12px; cursor: pointer; max-width: 100%; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.aud-file:hover, .aud-file.on { background: rgba(60,72,100,.8); }
.aud-meta { margin-top: 9px; font-size: 12px; opacity: .65; }
.aud-title { margin: 8px 0 12px; font-size: 15px; font-weight: 600; letter-spacing: .01em; opacity: .92; }
.aud-body { font-size: clamp(20px, 2.1vw, 28px); line-height: 1.24; font-weight: 600; letter-spacing: -.01em; padding: 0; border: 0; border-radius: 0; background: none; backdrop-filter: none; -webkit-backdrop-filter: none; text-shadow: 0 2px 18px rgba(0,0,0,.75); }
.aud-body .aud-rec, .aud-body .aud-res { font-size: 15px; line-height: 1.45; font-weight: 400; letter-spacing: 0; margin-top: 12px; }
.aud-act { display: flex; flex-wrap: wrap; align-items: center; gap: 6px 18px; margin-top: 18px; padding-top: 16px; border-top: 1px solid rgba(214,226,255,.2); pointer-events: auto; }
.aud-act:empty { display: none; }
.aud-ans, .aud-more { border: 0; background: none; color: inherit; font: inherit; font-size: 15px; cursor: pointer; padding: 8px 0; opacity: .78; }
.aud-ans:hover, .aud-more:hover { opacity: 1; }
.aud-ans.main { height: 40px; padding: 0 22px; border-radius: 20px; background: #f1f4fa; color: #0b0e16; font-weight: 600; opacity: 1; max-width: 100%; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.aud-ans.main:hover { background: #fff; }
.aud-ans:disabled { opacity: .4; cursor: default; }
.aud-more { margin-left: auto; font-size: 13px; opacity: .6; }
.aud-text:not(.more) .aud-back, .aud-text:not(.more) .aud-path { display: none; }
.aud-why .aud-rec, .aud-why .aud-res { display: block; margin-top: 10px; font-size: 14px; line-height: 1.45; opacity: .85; }
.aud-ans:focus-visible, .aud-more:focus-visible { outline: 2px solid #9fc0ff; outline-offset: 3px; }
.aud-nav { position: absolute; left: 50%; bottom: 84px; transform: translateX(-50%); display: flex; gap: 10px; align-items: center; pointer-events: auto; }
.aud-btn { width: 46px; height: 46px; border-radius: 50%; border: 1px solid rgba(214,226,255,.28); background: rgba(12,15,24,.6); color: inherit; font-size: 18px; cursor: pointer; backdrop-filter: blur(10px); -webkit-backdrop-filter: blur(10px); transition: background .2s, transform .2s; }
.aud-btn:hover { background: rgba(40,48,70,.75); transform: scale(1.06); }
.aud-btn:disabled { opacity: .35; cursor: default; transform: none; }
.aud-btn.end { width: auto; padding: 0 16px; border-radius: 23px; font-size: 13px; letter-spacing: .08em; }
.aud-head { position: absolute; left: clamp(16px, 4vw, 56px); top: 78px; font-size: 12px; letter-spacing: .3em; text-transform: uppercase; opacity: .75; white-space: nowrap; }
.aud-reply { margin-top: 10px; font-size: clamp(15px, 1.4vw, 18px); line-height: 1.45; padding: 12px 16px; border-radius: 14px; background: rgba(24,30,44,.5); border: 1px solid rgba(214,226,255,.12); white-space: pre-wrap; overflow-wrap: anywhere; max-height: 26vh; overflow: auto; pointer-events: auto; }
.aud-reply:empty { display: none; }
/* whose turn it is stands at the lower left, always: who speaks, who thinks, when the microphone is open */
.aud-lead { position: absolute; z-index: 2; left: clamp(16px, 4vw, 56px); bottom: 150px; max-width: min(460px, 44vw); display: none; pointer-events: auto; padding: 10px 14px; border-radius: 14px; background: rgba(8,10,18,.72); backdrop-filter: blur(8px); -webkit-backdrop-filter: blur(8px); }
.aud.real .aud-lead { display: block; }
.aud-state { display: flex; align-items: center; gap: 10px; font-size: 13px; letter-spacing: .16em; text-transform: uppercase; }
.aud-dot { flex: none; width: 14px; height: 14px; border-radius: 50%; background: #d8c9a3; box-shadow: 0 0 14px rgba(216,201,163,.7); transform: scale(calc(.75 + var(--lvl, 0) * 1.6)); transition: transform .08s linear, background .3s; }
.aud-lead.hoert .aud-dot { background: #7fd6a4; box-shadow: 0 0 16px rgba(127,214,164,.8); }
.aud-lead.denkt .aud-dot { background: #a9b6dd; animation: aud-think 1.4s ease-in-out infinite; }
.aud-lead.spricht .aud-dot { background: #e8c98a; }
@keyframes aud-think { 50% { opacity: .3; } }
.aud-mic { flex: none; font-size: 10px; letter-spacing: .14em; padding: 3px 8px; border-radius: 10px; border: 1px solid rgba(214,226,255,.25); opacity: .8; }
.aud-lead.hoert .aud-mic { border-color: rgba(127,214,164,.8); color: #a9f0c6; opacity: 1; }
.aud-hint { margin-top: 6px; font-size: 12px; opacity: .6; }
.aud-int { margin-top: 8px; height: 30px; padding: 0 14px; border-radius: 15px; border: 1px solid rgba(255,214,170,.4); background: rgba(40,28,16,.55); color: inherit; font: inherit; font-size: 12px; letter-spacing: .08em; cursor: pointer; }
.aud-int[hidden] { display: none; }
.aud-heard { margin-top: 8px; font-size: 14px; line-height: 1.4; opacity: .75; font-style: italic; overflow-wrap: anywhere; }
/* the window in which a bot shows a file */
.aud-show { position: absolute; left: clamp(16px, 3vw, 48px); top: 104px; bottom: 250px; width: min(780px, 50vw); display: flex; flex-direction: column; border-radius: 14px; background: rgba(12,15,24,.92); border: 1px solid rgba(214,226,255,.22); box-shadow: 0 12px 40px rgba(0,0,0,.5); pointer-events: auto; overflow: hidden; }
.aud-show[hidden] { display: none; }
.aud-show-bar { display: flex; align-items: center; gap: 6px; padding: 8px 10px; border-bottom: 1px solid rgba(214,226,255,.12); overflow-x: auto; }
.aud-show-bar .aud-file { flex: none; }
.aud-show-x { margin-left: auto; flex: none; width: 28px; height: 28px; border-radius: 50%; border: 0; background: rgba(255,255,255,.08); color: inherit; font-size: 16px; cursor: pointer; }
.aud-show-in { flex: 1; min-height: 0; overflow: auto; background: #f7f7f4; color: #1d1f24; }
.aud-show-in iframe { width: 100%; height: 100%; border: 0; display: block; background: #fff; }
.aud-show-in img { display: block; max-width: 100%; margin: 0 auto; }
.aud-show-in .md { padding: 18px 24px; font-size: 15px; line-height: 1.55; overflow-wrap: anywhere; }
.aud-show-in .md pre { white-space: pre-wrap; }
.aud-show-in .msg { padding: 18px 24px; font-size: 14px; }
.aud-open { position: fixed; left: 16px; bottom: 84px; z-index: 5; height: 34px; padding: 0 14px; border-radius: 17px; border: 1px solid rgba(214,226,255,.24); background: rgba(12,15,24,.55); color: #f1f4fa; font: inherit; font-size: 12px; letter-spacing: .14em; text-transform: uppercase; cursor: pointer; backdrop-filter: blur(10px); -webkit-backdrop-filter: blur(10px); }
.aud-open:hover { background: rgba(40,48,70,.75); } .aud-open[hidden] { display: none; }
@media (max-width: 760px) { .aud-text { left: 16px; right: 16px; width: auto; top: auto; bottom: 150px; transform: none; } .aud-text.show { transform: none; } .aud-text { top: 168px; bottom: auto; } .aud-body { max-height: 30vh; font-size: 20px; } .aud-lead { left: 16px; right: 16px; max-width: none; bottom: 138px; padding: 8px 12px; } .aud-hint { display: none; } .aud-show { left: 8px; right: 8px; width: auto; top: 70px; bottom: 50vh; } }
`;

const FRONT: Spot = { x: -0.52, y: 0.02, r: 0.4 };
/** the n-th one waiting (0 = next): a row going back and to the right, each smaller */
const waiting = (n: number): Spot => ({ x: -0.02 + 0.2 * n - 0.012 * n * n, y: 0.6 + 0.045 * n, r: 0.085 / (1 + 0.22 * n) });
const SHOWN = 5;   // so many wait in sight
const ease = (x: number) => x * x * (3 - 2 * x);
const OPTIO = CHANCELLOR_ID;
/** the same note talk.ts adds in its mode "Gespräch": an answer here is a turn in a talk, not a report */
// the markers [Gesprächsmodus: …] and [zeige: …] stay as they are in both languages: the server and this file read them
const TURN = () => getLang() === 'de' ? '\n[Gesprächsmodus: Antworte als Zug im Gespräch. Ja oder Nein, wenn das genügt, sonst ein Satz. Kein Bericht, keine Aufzählung. Ausführlich nur, wenn ich „erklär mir“ sage.]'
  + '\n[Audienz: Sprich so, dass ich es beim ersten Hören ohne Vorwissen verstehe – keine Knoten-IDs, keine unerklärten Abkürzungen. Willst du mir eine Datei aus deinem Knotenordner zeigen (Entwurf, PDF, Bild), schreib eine eigene Zeile „[zeige: <pfad im Knotenordner>]“ – ich sehe sie sofort hier.]'
  : '\n[Gesprächsmodus: Answer in English, as a turn in a conversation. Yes or no if that is enough, otherwise one sentence. No report, no list. Go into detail only when I say "explain".]'
  + '\n[Audienz: Speak so that I understand it the first time I hear it, without background knowledge – no node ids, no unexplained abbreviations. If you want to show me a file from your node folder (draft, PDF, picture), write a line of its own "[zeige: <path in the node folder>]" – I see it here at once.]';
const sleep = (ms: number) => new Promise<void>((res) => window.setTimeout(res, ms));
const plain = (t: string) => t.replace(/\[zeige:[^\]]*\]/gi, '').replace(/\[([^\]]+)\]\([^)]*\)/g, '$1').replace(/[*_#`>]+/g, '').replace(/\s+/g, ' ').trim();
/** a matter in one sentence, for the ear */
const oneSentence = (t: string) => { const p = plain(t), m = p.match(/^.{12,}?[.!?…](?=\s|$)/); const s = m ? m[0] : p; return s.length > 240 ? s.slice(0, 237).replace(/\s+\S*$/, '') + ' …' : s; };
/** question and recommendation of a blocker; older blockers carry both in one text ("…; Empfehlung: …") */
function matterOf(bl: Blocker | null): { q: string; rec: string } {
  if (!bl) return { q: '', rec: '' };
  const t = (bl.text ?? '').replace(/\s*\[(geprüft|checked)[^\]]*\]|\s*\[(ungeprüft|unchecked)\]/g, '').trim();
  const m = t.match(/^([\s\S]*?)[;.]?\s*(?:Empfehlung|Recommendation):\s*([\s\S]+)$/);
  const q = (bl.question ?? (m ? m[1] : t)).replace(/^(Anfrage|Request)\s*:\s*/i, '').replace(/^(Owner|Besitzer|Imperator)\s*[:–-]\s*/i, '').trim(), rec = (bl.recommendation ?? (m ? m[2] : '')).trim();
  return { q, rec };
}
const RESERVE = (): Record<string, string> => getLang() === 'de' ? { geld: 'Geld und Konten', privat: 'Privates', aussen: 'geht nach außen', loeschen: 'Löschen', bots: 'Bots anlegen oder stilllegen', zugang: 'persönlicher Zugang', technik: 'technisch nur du' }
  : { geld: 'money and accounts', privat: 'private matters', aussen: 'goes outside', loeschen: 'deleting', bots: 'creating or retiring bots', zugang: 'personal access', technik: 'technically only you' };
/** commands lead through the audience and never go to a bot; a few friendly words around them do not matter */
const FILL = new Set(['und', 'dann', 'also', 'ok', 'okay', 'gut', 'danke', 'bitte', 'jetzt', 'so', 'na', 'ja', 'alles', 'klar', 'der', 'die', 'das', 'den', 'zum', 'zur', 'mal', 'schön', 'prima', 'super', 'kommen', 'wir', 'gehen', 'machen', 'sehr', 'vielen', 'dank', 'erstmal', 'erst', 'einmal', 'für', 'heute']);
/** the same in English: "next please", "back", "that's it" … */
const FILL_EN = new Set(['and', 'then', 'so', 'ok', 'okay', 'good', 'thanks', 'thank', 'you', 'please', 'now', 'yes', 'all', 'right', 'the', 'one', 'very', 'much', 'great', 'fine', 'lets', 'let', 'us', 'go', 'for', 'today', 'alright']);
function commandEn(n: string): 'next' | 'prev' | 'end' | 'again' | null {
  const w = n.split(' ').filter(Boolean); if (!w.length || w.length > 7) return null;
  if (/^(that s it|thats it|that is it|that s all|end (the )?audience)( thanks| thank you)?$/.test(n)) return 'end';
  if (/^(again|once more|one more time|repeat|pardon|sorry)( please)?$/.test(n)) return 'again';
  const core = w.filter((x) => !FILL_EN.has(x)); if (!core.length) return null;
  if (core.every((x) => /^(next|continue|on)$/.test(x))) return 'next';
  if (core.every((x) => /^(back|previous)$/.test(x))) return 'prev';
  if (core.every((x) => /^(end|stop|finish|done|enough)$/.test(x))) return 'end';
  return null;
}
function command(n: string): 'next' | 'prev' | 'end' | 'again' | null {
  if (getLang() !== 'de') return commandEn(n);
  const w = n.split(' ').filter(Boolean); if (!w.length || w.length > 7) return null;
  if (/^(das war s|das wars|das war es|audienz (ende|beenden))( danke)?$/.test(n)) return 'end';
  if (/^(noch ?mal|noch einmal|wiederhol(e|en)?|wie bitte)( bitte)?$/.test(n)) return 'again';
  const core = w.filter((x) => !FILL.has(x)); if (!core.length) return null;
  if (core.every((x) => /^(weiter|nächste[rsn]?|next)$/.test(x))) return 'next';
  if (core.every((x) => /^(zurück|vorherige[rsn]?)$/.test(x))) return 'prev';
  if (core.every((x) => /^(ende|beenden|schluss|genug|feierabend)$/.test(x))) return 'end';
  return null;
}
/** files a reply wants shown: "[zeige: a.md, b.pdf]" relative to the bot's folder, or links into data/nodes/<id>/… */
function filesIn(reply: string, bot: string): Shown[] {
  const out: Shown[] = [];
  for (const m of reply.matchAll(/\[zeige:\s*([^\]]+)\]/gi)) for (const p of m[1].split(',')) if (p.trim()) out.push({ node: bot, path: p.trim().replace(/^\.?\//, '') });
  for (const m of reply.matchAll(/\/nodes\/([\w-]+)\/([^\s)\]"'<>]+)/g)) { let p = m[2].replace(/[.,;:]+$/, ''); try { p = decodeURIComponent(p); } catch { /* keep it as written */ } out.push({ node: m[1], path: p }); }
  return out.filter((f, i) => !/(^|\/)\.\.?(\/|$)/.test(f.path) && out.findIndex((g) => g.node === f.node && g.path === f.path) === i).slice(0, 6);
}
const esc = (t: string) => t.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
/** a little markdown, enough to read a draft: headings, lists, bold, italics, code; links as their text */
function md(t: string): string {
  const inl = (x: string) => esc(x).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>').replace(/(^|[^*])\*([^*]+)\*/g, '$1<i>$2</i>').replace(/`([^`]+)`/g, '<code>$1</code>').replace(/\[([^\]]+)\]\([^)]*\)/g, '<u>$1</u>');
  let out = '', list = false, code = false;
  for (const l of t.split('\n')) {
    if (/^```/.test(l)) { if (list) { out += '</ul>'; list = false; } out += code ? '</pre>' : '<pre>'; code = !code; continue; }
    if (code) { out += esc(l) + '\n'; continue; }
    const h = l.match(/^(#{1,6})\s+(.*)$/), li = l.match(/^\s*(?:[-*]|\d+\.)\s+(.*)$/);
    if (!li && list) { out += '</ul>'; list = false; }
    if (h) out += `<h${Math.min(4, h[1].length + 1)}>${inl(h[2])}</h${Math.min(4, h[1].length + 1)}>`;
    else if (li) { if (!list) { out += '<ul>'; list = true; } out += `<li>${inl(li[1])}</li>`; }
    else if (/^\s*(-{3,}|\*{3,})\s*$/.test(l)) out += '<hr>';
    else if (/^\s*\|/.test(l)) out += `<pre>${esc(l)}</pre>`;
    else if (l.trim()) out += `<p>${inl(l)}</p>`;
  }
  return out + (list ? '</ul>' : '') + (code ? '</pre>' : '');
}
type Stage = 'ruht' | 'spricht' | 'hört' | 'versteht' | 'denkt';
interface Run { id: string; threadId: string; status: string; reply?: string; error?: string }

export function installAudienz() {
  const style = document.createElement('style'); style.textContent = CSS; document.head.appendChild(style);
  const root = document.createElement('div'); root.className = 'aud'; root.hidden = true;
  root.innerHTML = `<div class="aud-veil"></div><div class="aud-head">${tr('Audienz', 'Audience')}</div>
    <div class="aud-text"><div class="aud-count"></div><div class="aud-title"></div><div class="aud-path"></div><div class="aud-body"></div><div class="aud-act"></div><div class="aud-files"></div><div class="aud-back"><div class="aud-why"></div><div class="aud-meta"></div></div><div class="aud-reply"></div></div>
    <div class="aud-show" hidden><div class="aud-show-bar"><button class="aud-show-x" title="${tr('Schließen (Esc)', 'Close (Esc)')}" aria-label="${tr('Schließen', 'Close')}">×</button></div><div class="aud-show-in"></div></div>
    <div class="aud-lead" role="status" aria-live="polite"><div class="aud-state"><span class="aud-dot"></span><span class="aud-who"></span><span class="aud-mic"></span></div><div class="aud-hint"></div><button class="aud-int" type="button" hidden>${tr('Unterbrechen (Leertaste)', 'Interrupt (space bar)')}</button><div class="aud-heard"></div></div>
    <div class="aud-nav"><button class="aud-btn prev" title="${tr('Zurück (←)', 'Back (←)')}" aria-label="${tr('Zurück', 'Back')}">←</button><button class="aud-btn next" title="${tr('Weiter (→)', 'Next (→)')}" aria-label="${tr('Weiter', 'Next')}">→</button><button class="aud-btn end" title="${tr('Audienz beenden (Esc)', 'End the audience (Esc)')}">${tr('Beenden', 'End')}</button></div>`;
  document.body.appendChild(root);
  const q = <T extends HTMLElement>(s: string) => root.querySelector<T>(s)!;
  const text = q('.aud-text'), count = q('.aud-count'), title = q('.aud-title'), path = q('.aud-path'), body = q('.aud-body'), meta = q('.aud-meta'), filesEl = q('.aud-files'), act = q('.aud-act'), why = q('.aud-why');
  const prev = q<HTMLButtonElement>('.aud-btn.prev'), next = q<HTMLButtonElement>('.aud-btn.next'), end = q<HTMLButtonElement>('.aud-btn.end');
  const replyEl = q('.aud-reply'), lead = q('.aud-lead'), who = q('.aud-who'), micEl = q('.aud-mic'), hint = q('.aud-hint'), intBtn = q<HTMLButtonElement>('.aud-int'), heardEl = q('.aud-heard');
  const showEl = q('.aud-show'), showBar = q('.aud-show-bar'), showIn = q('.aud-show-in'), showX = q<HTMLButtonElement>('.aud-show-x');
  const openBtn = document.createElement('button'); openBtn.type = 'button'; openBtn.className = 'aud-open'; openBtn.hidden = true; openBtn.title = tr('Audienz: die Planeten mit einem Anliegen kommen zu dir, der Kanzler führt durch das Gespräch', 'Audience: the planets with a matter come to you, the Chancellor leads through the conversation');
  // its place is in the row beside Vox (ping.ts builds that row before this runs); without it the button stands alone at the lower left
  { const bar = document.querySelector('.vox-side.l'); if (bar) { openBtn.className = 'vox-pill'; bar.appendChild(openBtn); } else document.body.appendChild(openBtn); }

  // ---------- the window in which a bot shows files ----------
  let shown: Shown[] = [], showing = -1;
  const raw = (f: Shown) => `/api/node-raw?id=${encodeURIComponent(f.node)}&path=${encodeURIComponent(f.path)}`;
  const fileName = (f: Shown) => f.path.split('/').pop() || f.path;
  function showBarRender() {
    showBar.replaceChildren(...shown.map((f, i) => { const b = document.createElement('button'); b.type = 'button'; b.className = 'aud-file' + (i === showing ? ' on' : ''); b.textContent = fileName(f); b.title = `${f.node}/${f.path}`; b.onclick = () => void openFile(i); return b; }), showX);
    filesEl.replaceChildren(...shown.map((f, i) => { const b = document.createElement('button'); b.type = 'button'; b.className = 'aud-file' + (i === showing ? ' on' : ''); b.textContent = '▸ ' + fileName(f); b.title = tr('Zeigen', 'Show'); b.onclick = () => void openFile(i); return b; }));
  }
  async function openFile(i: number) {
    const f = shown[i]; if (!f) return; showing = i; showEl.hidden = false; showBarRender();
    const ext = (f.path.split('.').pop() ?? '').toLowerCase(), src = raw(f), frame = (sandboxed: boolean) => { const fr = document.createElement('iframe'); if (sandboxed) fr.setAttribute('sandbox', ''); fr.src = src; fr.title = fileName(f); return fr; };
    const msg = (t: string) => { const d = document.createElement('div'); d.className = 'msg'; d.textContent = t; return d; };
    if (/^(png|jpe?g|gif|webp|svg)$/.test(ext)) { const img = new Image(); img.src = src; img.alt = fileName(f); img.onerror = () => showIn.replaceChildren(msg(tr(`${fileName(f)} ist im Ordner von ${f.node} nicht zu finden.`, `${fileName(f)} cannot be found in the folder of ${f.node}.`))); showIn.replaceChildren(img); return; }
    if (ext === 'pdf') { showIn.replaceChildren(frame(false)); return; }                       // the browser's own PDF viewer
    if (/^html?$/.test(ext)) { showIn.replaceChildren(frame(true)); return; }                   // no scripts, not our origin
    if (/^(md|markdown|txt|csv|json|log|yaml|yml|py|ts|js)$/.test(ext)) {
      try {
        const r = await fetch(`/api/node-file?id=${encodeURIComponent(f.node)}&path=${encodeURIComponent(f.path)}`), t = await r.text();
        if (showing !== i) return;
        if (!r.ok) throw new Error(((): string => { try { return (JSON.parse(t) as { error?: string }).error ?? t; } catch { return t; } })());
        const d = document.createElement('div'); d.className = 'md'; d.innerHTML = /^(md|markdown)$/.test(ext) ? md(t) : `<pre>${esc(t)}</pre>`; showIn.replaceChildren(d);
      } catch (e) { if (showing === i) showIn.replaceChildren(msg(tr(`Nicht lesbar: ${(e as Error).message}`, `Not readable: ${(e as Error).message}`))); }
      return;
    }
    const a = document.createElement('a'); a.href = src + '&dl=1'; a.textContent = tr(`${fileName(f)} herunterladen`, `Download ${fileName(f)}`); const d = msg(tr('Diese Art Datei kann das Fenster nicht zeigen. ', 'The window cannot show this kind of file. ')); d.append(a); showIn.replaceChildren(d);
  }
  function closeShow() { showEl.hidden = true; showIn.replaceChildren(); showing = -1; showBarRender(); }
  function setShown(list: Shown[], open: boolean) { shown = list; showing = -1; showIn.replaceChildren(); showEl.hidden = true; showBarRender(); if (open && list.length) void openFile(0); }
  function addShown(list: Shown[]) { const add = list.filter((f) => !shown.some((g) => g.node === f.node && g.path === f.path)); if (!list.length) return; shown = [...shown, ...add]; void openFile(shown.findIndex((g) => g.node === list[0].node && g.path === list[0].path)); }
  showX.onclick = closeShow;

  // ---------- the real audience: voices, the microphone, the talk ----------
  /** real = with voices and bots; optio = nobody stands in front, the Optio has the word (opening, closing, or nobody waits); over = the last matter is through */
  let real = false, optio = false, over = false, wantReal = /audienz(?!-demo)/.test(location.hash), turn = 0, stage: Stage = 'ruht', speaker = '', dry = false, since = 0;
  let voice: HTMLAudioElement | null = null, speech: AbortController | null = null, mic: AbortController | null = null, runId: string | null = null, resetMic: (() => void) | null = null, micOk = false;
  const threads = new Map<string, string>();
  const post = (body: unknown) => ({ method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) });
  const titleOf = (id: string) => { const u = last?.u, i = u?.byId.get(id); if (i === undefined || !u) return id; const n = u.bodies[i].node; return id === CHANCELLOR_ID ? n.agentProfile?.name || n.title : n.title; };
  /** the bot that answers for a body: the network bot for a contact, itself if it is a bot, else the nearest bot above (as talkTarget in main.ts) */
  function botOf(id: string): string | null {
    const u = last?.u, i = u?.byId.get(id); if (!u || i === undefined) return null;
    const b = u.bodies[i], isBot = (x: string) => { const k = u.byId.get(x); return k !== undefined && !!(u.bodies[k].node as { isBot?: boolean }).isBot; };
    if (b.kind === 'person' && isBot('netzwerken')) return 'netzwerken';
    if (isBot(id)) return id;
    return [...b.path].reverse().map((p) => p.id).find(isBot) ?? null;
  }
  let tick = 0;
  /** what is happening right now, always in sight: who speaks, who thinks, whether the microphone is open */
  function show(st: Stage, name = speaker) {
    stage = st; speaker = name; window.clearInterval(tick);
    lead.className = 'aud-lead ' + ({ ruht: '', spricht: 'spricht', hört: 'hoert', versteht: 'denkt', denkt: 'denkt' } as const)[st];
    const label = () => st === 'spricht' ? tr(`${name} spricht`, `${name} is speaking`) : st === 'hört' ? tr('Du bist dran', 'Your turn') : st === 'versteht' ? tr('Verstehe …', 'Understanding …') : st === 'denkt' ? tr(`${name} überlegt … ${Math.round((Date.now() - since) / 1000)} s`, `${name} is thinking … ${Math.round((Date.now() - since) / 1000)} s`) : name ? tr(`${name} tritt vor`, `${name} steps forward`) : '';
    who.textContent = label(); if (st === 'denkt') tick = window.setInterval(() => { if (stage === 'denkt') who.textContent = label(); }, 1000);
    micEl.textContent = st === 'hört' ? (micOk ? tr('Mikro offen', 'Mic open') : tr('Mikro aus', 'Mic off')) : tr('Mikro zu', 'Mic closed');
    hint.textContent = st === 'hört' ? (micOk ? tr('Sprich jetzt. „Weiter“ / „der Nächste“ · „zurück“ · „Ende“ – oder → ← Esc.', 'Speak now. "Next" / "next please" · "back" · "end" – or → ← Esc.') : tr('Ohne Mikrofon: → ← Esc führen weiter.', 'Without a microphone: → ← Esc lead on.'))
      : st === 'spricht' ? tr('Leertaste unterbricht – dann bist du dran.', 'The space bar interrupts – then it is your turn.')
      : st === 'denkt' ? tr('Leertaste unterbricht und bricht die Antwort ab.', 'The space bar interrupts and cancels the answer.')
      : st === 'versteht' ? tr('Was du gesagt hast, wird erkannt.', 'What you said is being recognised.') : '';
    intBtn.hidden = !(st === 'spricht' || st === 'denkt');
    if (st !== 'hört') lead.style.setProperty('--lvl', '0'); else resetMic?.();   // a fresh turn: nothing heard before counts
  }
  const hush = () => { speech?.abort(); speech = null; const a = voice; voice = null; a?.pause(); };
  const cancelRun = () => { if (runId && !dry) void fetch('/api/bot/cancel', post({ runId })).catch(() => undefined); runId = null; };
  /** the owner takes the word on purpose (space bar or the button): the voice falls silent, a running answer is dropped */
  function interrupt() { if (!active || !real || !(stage === 'spricht' || stage === 'denkt')) return; turn++; hush(); cancelRun(); void yourTurn(turn); }
  /** the owner's turn: the microphone opens only a moment after the speakers fell silent, so it does not hear their echo */
  async function yourTurn(token: number) { show('ruht', ''); micEl.textContent = tr('Mikro zu', 'Mic closed'); await sleep(450); if (token === turn && active) show('hört'); }
  /** say it in the voice of a bot; without a voice on the server the words stand for as long as reading them takes */
  async function speak(text: string, nodeId: string, token: number) {
    text = plain(text); if (token !== turn || !text) return;
    show('spricht', titleOf(nodeId)); const ac = new AbortController(); speech = ac;
    try {
      const r = await fetch('/api/tts', { ...post({ text, fast: true, nodeId }), signal: ac.signal });
      if (token !== turn || ac.signal.aborted) return;
      if (r.status === 200) {
        const a = new Audio(URL.createObjectURL(await r.blob())); voice = a;
        await new Promise<void>((res) => { a.onended = a.onerror = a.onpause = () => res(); a.play().catch(() => res()); });
        URL.revokeObjectURL(a.src); if (voice === a) voice = null;
      } else { if (r.status !== 204) heardEl.textContent = tr('Sprachausgabe: ', 'Voice output: ') + ((await r.json().catch(() => ({}))) as { error?: string }).error; await sleep(Math.min(7000, 1200 + text.length * 45)); }
    } catch { /* stopped, or the server is away: the words stand in the picture */ }
  }

  // ---------- the protocol: each planet the owner leaves goes to the antechamber ----------
  let seg: { nodeId: string | null; bot: string; matter: string; since: string } | null = null, firstSeg = true;
  function leave(how: 'weiter' | 'zurück' | 'ende') {
    const s = seg; seg = null; if (!s || dry) return;
    const first = firstSeg; firstSeg = false;
    void fetch('/api/audienz', { ...post({ segment: { ...s, how }, first }), keepalive: true }).catch(() => undefined);
  }
  function enter(nodeId: string | null, bot: string, matter = '') { if (seg && seg.nodeId === nodeId) return; seg = { nodeId, bot, matter, since: new Date().toISOString() }; }

  function card(id: string | null, words = '') {
    const u = last?.u, i = id && u ? u.byId.get(id) : undefined, b = i === undefined || !u ? null : u.bodies[i], bl = id && u ? blockerOf(u, id) : null;
    shownFor = id ?? ''; textAt = (last?.now ?? 0) + (id ? 900 : 0); text.classList.remove('show'); replyEl.textContent = '';
    count.textContent = id ? tr(`Anliegen ${at + 1} von ${list.length}`, `Matter ${at + 1} of ${list.length}`) : tr('Kanzler', 'Chancellor');
    title.textContent = id ? b?.node.title ?? id : titleOf(OPTIO);
    path.textContent = b && id ? b.path.slice(0, -1).map((x) => x.title).join(' › ') : '';
    if (id) {
      const { q: qq, rec } = matterOf(bl);
      body.replaceChildren(document.createTextNode(qq || tr('Kein Text zum Anliegen hinterlegt.', 'No text stored for this matter.')));
      // a decision carries its answer on the button; work for the owner's own hands keeps "done"; the rest waits behind "more"
      const an = answerOf(bl, qq, rec, !!botOf(id), tr('Ja', 'Yes'), tr('Nein', 'No')), open = !an.decision || an.plain;
      const line = (cls: string, t: string) => { const r = document.createElement('span'); r.className = cls; r.textContent = t; return r; };
      const btn = (cls: string, label: string, say: string, tip = '') => { const x = document.createElement('button'); x.type = 'button'; x.className = cls; x.textContent = label; if (tip) x.title = tip; x.disabled = !real; x.addEventListener('click', () => hear(say)); return x; };
      const more = document.createElement('button'); more.type = 'button'; more.className = 'aud-more'; more.textContent = tr('Mehr', 'More'); more.addEventListener('click', () => text.classList.toggle('more'));
      text.classList.remove('more'); why.replaceChildren();
      if (rec) (open ? body : why).append(line('aud-rec', tr('Empfehlung: ', 'Recommendation: ') + rec));
      if (bl?.kind === 'handarbeit' && bl.answer) body.append(line('aud-res', bl.answer));
      if (bl?.reserve) why.append(line('aud-res', tr('Dir vorbehalten: ', 'Reserved for you: ') + (RESERVE()[bl.reserve] ?? bl.reserve)));
      act.replaceChildren(...(an.decision
        ? [btn('aud-ans main', an.short, tr(`${an.short} – wie du es empfiehlst.`, `${an.short} – as you recommend.`), rec), btn('aud-ans', an.other, tr(`${an.other} – entgegen deiner Empfehlung.`, `${an.other} – against your recommendation.`))]
        : [btn('aud-ans main', tr('Erledigt', 'Done'), tr('Das ist erledigt.', 'That is done.'))]), more);
    } else { body.textContent = words; act.replaceChildren(); why.replaceChildren(); text.classList.remove('more'); }
    const day = bl?.at ? new Date(bl.at) : null, heard = heardBefore(bl);
    meta.textContent = id ? [day && !isNaN(+day) ? tr('seit ', 'since ') + day.toLocaleDateString(locale(), { day: 'numeric', month: 'long', year: 'numeric' }) : '', bl?.by ? tr('gemeldet von ', 'reported by ') + bl.by : '', heard ? tr(`schon gehört am ${new Date(bl!.heardAt!).toLocaleDateString('de-DE')} – wartet auf den Bot`, `already heard on ${new Date(bl!.heardAt!).toLocaleDateString('en-US')} – waiting for the bot`) : ''].filter(Boolean).join(' · ') : '';
    prev.disabled = !over && (optio || at === 0); next.disabled = over;
    setShown(id && bl?.show?.length ? bl.show.map((p) => ({ node: id, path: p })) : [], !!id);
  }
  /** the Optio has the word */
  async function optioSays(words: string, then?: () => void) {
    const token = ++turn; hush(); cancelRun(); optio = true; card(null, words);
    if (!seg || seg.nodeId !== null) enter(null, OPTIO);
    await speak(words, OPTIO, token); if (token !== turn) return;
    if (then) then(); else void yourTurn(token);
  }
  /** the one in front states its matter, in its own voice: who it is, what it needs, what it recommends */
  async function present() {
    const token = ++turn; hush(); cancelRun(); optio = false; over = false;
    const id = list[at]; card(id); show('ruht', titleOf(id));
    const bl = last ? blockerOf(last.u, id) : null, { q: qq, rec } = matterOf(bl), bot = botOf(id) ?? id;
    enter(id, bot, [qq, rec ? tr(`Empfehlung: ${rec}`, `Recommendation: ${rec}`) : ''].filter(Boolean).join(' – '));
    await sleep(1500); if (token !== turn) return;                       // it speaks when it has arrived
    const u = last?.u, i = u?.byId.get(id), area = u && i !== undefined ? u.bodies[i].path.slice(0, -1).at(-1)?.title : undefined;
    const intro = area ? tr(`Hier ist ${titleOf(id)}, aus dem Bereich ${area}.`, `This is ${titleOf(id)}, from ${area}.`) : tr(`Hier ist ${titleOf(id)}.`, `This is ${titleOf(id)}.`);
    const matter = qq ? tr(`Ich brauche von dir: ${oneSentence(qq)}${rec ? ` Ich empfehle: ${oneSentence(rec)}` : ''}`, `I need from you: ${oneSentence(qq)}${rec ? ` I recommend: ${oneSentence(rec)}` : ''}`) : tr('Ich habe ein Anliegen, aber es steht kein Text dabei.', 'I have a matter, but there is no text with it.');
    await speak(`${intro} ${matter}`, bot, token); if (token !== turn) return;
    void yourTurn(token);
  }
  const opening = () => { const n = list.length; over = false; void optioSays(n === 0 ? tr('Blocker gibt es keine. Frag mich, was du wissen willst – oder sag Ende.', 'There are no blockers. Ask me what you want to know – or say end.') : n === 1 ? tr('Ein Anliegen wartet auf dich.', 'One matter is waiting for you.') : tr(`${n} Anliegen warten auf dich.`, `${n} matters are waiting for you.`), n ? () => void present() : undefined); };
  const closing = () => { const n = list.length; over = true; void optioSays(tr(`Das ${n === 1 ? 'war das eine Anliegen' : `waren alle ${n} Anliegen`}. Frag mich noch etwas – oder sag Ende.`, `${n === 1 ? 'That was the one matter' : `Those were all ${n} matters`}. Ask me something else – or say end.`)); };
  function go(d: number) {
    if (!active || !real) return;
    if (d > 0) { if (over) return; leave('weiter'); if (optio) { if (list.length) void present(); return; } if (at >= list.length - 1) return closing(); at++; return void present(); }
    leave('zurück');
    if (over) return void present();
    if (optio || at === 0) return void present();
    at--; void present();
  }
  /** the owner said something to a bot: send it, wait for the run, read the reply out */
  async function ask(nodeId: string, words: string, about: string | null) {
    const token = ++turn; hush(); cancelRun(); replyEl.textContent = ''; since = Date.now(); show('denkt', titleOf(nodeId));
    try {
      let run: Run;
      if (dry) { await sleep(900); run = { id: 'probe', threadId: 'probe', status: 'fertig', reply: tr(`(Probe, kein Lauf) ${titleOf(nodeId)} hat gehört: ${words}`, `(Trial, no run) ${titleOf(nodeId)} heard: ${words}`) + (/zeig/i.test(words) || (getLang() !== 'de' && /show/i.test(words)) ? '\n[zeige: CLAUDE.md]' : '') }; }
      else {
        const r = await fetch('/api/bot/run', post({ nodeId, text: words + TURN(), threadId: threads.get(nodeId) ?? null, via: 'stimme', about: about && about !== nodeId ? about : null }));
        if (!r.ok) throw new Error(await r.text());
        run = await r.json() as Run;
        if (token !== turn) { void fetch('/api/bot/cancel', post({ runId: run.id })).catch(() => undefined); return; }
        runId = run.id; if (run.threadId) threads.set(nodeId, run.threadId);
        while (token === turn && run.status === 'läuft') {
          await sleep(1500); if (token !== turn) return;
          const all = await (await fetch('/api/bot/runs')).json() as Run[]; run = all.find((x) => x.id === run.id) ?? run;
        }
      }
      if (token !== turn) return; runId = null;
      if (run.status === 'fertig' && run.reply) {
        const said = run.reply.replace(/\n?\s*\[zeige:[^\]]*\]\s*/gi, '\n').trim(), files = filesIn(run.reply, nodeId);
        replyEl.textContent = `${titleOf(nodeId)}: ${said}`; text.classList.add('show');
        if (files.length) addShown(files);
        await speak(said.replace(/\n*\s*(Bei OK werde ich|On OK I will)[^\n]*$/i, ''), nodeId, token);
      }
      else replyEl.textContent = run.error || tr('Der Lauf ist ohne Antwort zu Ende gegangen.', 'The run ended without an answer.');
    } catch (e) { if (token !== turn) return; runId = null; replyEl.textContent = tr(`Nicht gesendet: ${(e as Error).message}`, `Not sent: ${(e as Error).message}`); }
    if (token === turn) void yourTurn(token);
  }
  /** what the owner said: a command leads through the audience, everything else is an answer to whoever has the word */
  function hear(raw: string) {
    const words = raw.trim(); if (!active || !real || !words) return;
    const n = words.toLowerCase().replace(/[^a-zäöüß ]/g, ' ').replace(/\s+/g, ' ').trim();
    const c = command(n);
    if (c) {
      heardEl.textContent = tr(`„${words}“ – ${c === 'next' ? 'weiter' : c === 'prev' ? 'zurück' : c === 'end' ? 'Ende' : 'noch einmal'}`, `"${words}" – ${c === 'next' ? 'next' : c === 'prev' ? 'back' : c === 'end' ? 'end' : 'once more'}`);
      if (c === 'next') return go(1);
      if (c === 'prev') return go(-1);
      if (c === 'end') return stop();
      return optio ? void (over ? closing() : opening()) : void present();
    }
    if (!n) return;
    const id = optio ? null : list[at], bot = id && !addressesChancellor(words) ? botOf(id) : OPTIO;
    if (!bot) { replyEl.textContent = tr('Für diesen Körper ist kein Bot zuständig.', 'No bot is in charge of this body.'); return; }
    heardEl.textContent = tr(`„${words}“ → an ${titleOf(bot)}`, `"${words}" → to ${titleOf(bot)}`);
    void ask(bot, words, id);
  }
  async function transcribe(audio: Blob) {
    if (!active || !real || stage !== 'hört') return;
    const token = turn; show('versteht');
    try {
      const r = await fetch('/api/stt', { method: 'POST', headers: { 'Content-Type': audio.type }, body: audio }), j = await r.json() as { text?: string; error?: string };
      if (!active || !real || token !== turn) return;
      if (!r.ok || j.error) throw new Error(j.error || r.statusText);
      if (j.text?.trim()) hear(j.text);
    } catch (e) { heardEl.textContent = tr('Spracherkennung: ', 'Speech recognition: ') + (e as Error).message; }
    if (token === turn && active && (stage as Stage) === 'versteht') show('hört');   // nothing went out: still the owner's turn
  }
  /** a pause of the owner's choice in the talk panel, but never shorter than 1.8 s: a turn should not end mid-sentence */
  const pause = () => { try { return Math.max(1.8, Number((JSON.parse(localStorage.getItem('mind-voice-pref') || '{}') as { pause?: number }).pause) || 0); } catch { return 1.8; } };
  async function listen() {
    const input = new AbortController(); mic = input;
    try {
      // open only while it is the owner's turn: never while a voice plays, a bot thinks or speech is being recognised
      resetMic = await voiceInput(input.signal, {
        mode: () => stage === 'hört' ? 'waiting' : 'muted',
        preferences: () => ({ pause: pause() }),
        sensitivity: () => 'normal',
        level: (v) => { if (stage === 'hört') lead.style.setProperty('--lvl', String(Math.min(1, v))); },
        interrupt: () => undefined,
        utterance: (audio) => void transcribe(audio),
      });
      micOk = !input.signal.aborted; if (stage === 'hört') show('hört');
    } catch (e) { micOk = false; if (!input.signal.aborted) { heardEl.textContent = tr('Mikrofon: ', 'Microphone: ') + (e as Error).message + tr(' – die Pfeiltasten führen weiter.', ' – the arrow keys lead on.'); if (stage === 'hört') show('hört'); } }
  }

  let active = false, wanted = /audienz/.test(location.hash), list: string[] = [], at = 0, shownFor = '', textAt = 0, last: AudienzFrame | null = null;
  const guests = new Map<string, Guest>();
  const blockerOf = (u: Universe, id: string): Blocker | null => { const i = u.byId.get(id); return i === undefined ? null : (u.bodies[i].node as { blocker?: Blocker | null }).blocker ?? null; };
  /** heard in an earlier audience and not changed since: the bot has not decided yet, so it waits at the back */
  const heardBefore = (bl: Blocker | null) => !!bl?.heardAt && bl.heardAt > (bl.changedAt ?? bl.at ?? '');

  function start(withVoices = false) {
    const f = last; if (!f || !f.on) { wanted = true; wantReal = withVoices; return false; }
    if (active) stop();
    list = f.u.bodies.filter((b) => (b.node as { blocker?: Blocker | null }).blocker).map((b) => b.id)
      .sort((a, b) => { const x = blockerOf(f.u, a), y = blockerOf(f.u, b); return (+heardBefore(x) - +heardBefore(y)) || (x?.at ?? '').localeCompare(y?.at ?? ''); });   // the oldest matter first, the ones already heard last
    wanted = false; if (!list.length && !withVoices) { say(tr('Niemand wartet: kein Planet hat ein Anliegen.', 'Nobody is waiting: no planet has a matter.')); return false; }
    real = withVoices; root.classList.toggle('real', real); heardEl.textContent = ''; replyEl.textContent = ''; show('ruht', '');
    active = true; at = 0; shownFor = ''; root.hidden = false; document.body.classList.add('aud-on'); requestAnimationFrame(() => root.classList.add('on'));
    (window as unknown as { universe?: { command(t: string): unknown } }).universe?.command('Übersicht');   // the owner sits in the middle and looks at his galaxy
    if (real) { threads.clear(); seg = null; firstSeg = true; micOk = false; void listen(); opening(); }
    return true;
  }
  function stop() { if (real) leave('ende'); turn++; hush(); cancelRun(); mic?.abort(); mic = null; resetMic = null; micOk = false; window.clearInterval(tick); closeShow(); shown = []; real = false; optio = false; over = false; active = false; document.body.classList.remove('aud-on'); root.classList.remove('on'); text.classList.remove('show'); window.setTimeout(() => { if (!active) root.hidden = true; }, 900); if (/audienz/.test(location.hash)) history.replaceState(null, '', location.pathname + location.search); }
  function step(d: number) { if (!active) return; if (real) return go(d); const n = Math.max(0, Math.min(list.length - 1, at + d)); if (n !== at) { at = n; text.classList.remove('show'); } }
  function say(t: string) { title.textContent = ''; count.textContent = ''; path.textContent = ''; meta.textContent = ''; body.textContent = t; root.hidden = false; root.classList.add('on'); text.classList.add('show'); window.setTimeout(() => { if (!active) { text.classList.remove('show'); root.classList.remove('on'); root.hidden = true; } }, 4000); }

  prev.onclick = () => step(-1); next.onclick = () => step(1); end.onclick = stop; openBtn.onclick = () => { start(true); }; intBtn.onclick = interrupt;
  window.addEventListener('keydown', (e) => {
    if (!active || e.metaKey || e.ctrlKey || e.altKey || e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;
    const d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
    if (d) step(d);
    else if (e.key === ' ') { if (real) interrupt(); else step(1); }
    else if (e.key === 'Escape') { if (!showEl.hidden) closeShow(); else stop(); }
    else return;
    e.preventDefault(); e.stopImmediatePropagation();
  }, true);
  window.addEventListener('hashchange', () => { if (/audienz/.test(location.hash) && !active) { const r = /audienz(?!-demo)/.test(location.hash); if (!start(r)) { wanted = true; wantReal = r; } } });

  function write(u: Universe, now: number) {
    if (real) { if (now > textAt) text.classList.add('show'); return; }   // the real audience writes its own card
    const id = list[at]; if (id === shownFor) { if (now > textAt) text.classList.add('show'); return; }
    shownFor = id; textAt = now + 900;   // the words come when the planet has arrived
    const i = u.byId.get(id), b = i === undefined ? null : u.bodies[i], bl = blockerOf(u, id);
    count.textContent = tr(`Anliegen ${at + 1} von ${list.length}`, `Matter ${at + 1} of ${list.length}`);
    title.textContent = b?.node.title ?? id;
    path.textContent = b ? b.path.slice(0, -1).map((p) => p.title).join(' › ') : '';
    body.textContent = bl?.text?.trim() || tr('Kein Text zum Anliegen hinterlegt.', 'No text stored for this matter.');
    const day = bl?.at ? new Date(bl.at) : null;
    meta.textContent = [day && !isNaN(+day) ? tr('seit ', 'since ') + day.toLocaleDateString(locale(), { day: 'numeric', month: 'long', year: 'numeric' }) : '', bl?.by ? tr('gemeldet von ', 'reported by ') + bl.by : ''].filter(Boolean).join(' · ');
    prev.disabled = at === 0; next.disabled = at === list.length - 1;
  }

  const m = new THREE.Vector3(), right = new THREE.Vector3(), up = new THREE.Vector3(), fwd = new THREE.Vector3();
  /** called once per picture, after the world has placed its bodies and the camera stands */
  function place(f: AudienzFrame) {
    last = f;
    if (wanted && f.on && f.u.bodies.length > 1) start(wantReal);
    { const n = f.on && !active ? f.u.bodies.reduce((s, b) => s + ((b.node as { blocker?: Blocker | null }).blocker ? 1 : 0), 0) : -1, label = n < 0 ? '' : n ? tr(`Audienz · ${n}`, `Audience · ${n}`) : tr('Audienz', 'Audience');
      if (openBtn.hidden !== n < 0) openBtn.hidden = n < 0; if (label && openBtn.textContent !== label) openBtn.textContent = label; }
    if (active && !f.on) stop();
    if (!active && !guests.size) return;
    // who stands where
    const want = new Map<string, Spot>();
    if (active) {
      const front = !(real && optio) && list.length > 0, from = front ? at + 1 : over ? list.length : at;   // while the Optio has the word nobody stands in front
      if (front) want.set(list[at], FRONT);
      for (let n = 0; n < SHOWN && from + n < list.length; n++) want.set(list[from + n], waiting(n));
      write(f.u, f.now);
    }
    for (const [id, to] of want) { const g = guests.get(id); if (g) { g.to = to; g.in = true; } else guests.set(id, { id, w: 0, spot: { ...to, x: to.x + 0.5, y: to.y + 0.15 }, to, in: true }); }
    for (const g of guests.values()) if (!want.has(g.id)) g.in = false;
    const e = f.camera.matrixWorld.elements, tan = Math.tan((f.camera.fov * Math.PI) / 360), k = 1 - Math.exp(-f.dt * 3.2);
    right.set(e[0], e[1], e[2]); up.set(e[4], e[5], e[6]); fwd.set(-e[8], -e[9], -e[10]);
    const c = f.camera.position; let near = f.camera.near;
    for (const g of [...guests.values()]) {
      const i = f.u.byId.get(g.id);
      g.w = Math.max(0, Math.min(1, g.w + (g.in ? 1 : -1) * f.dt / (g.in ? 1.6 : 2.2)));
      if (i === undefined || (!g.in && g.w <= 0)) { guests.delete(g.id); continue; }
      g.spot.x += (g.to.x - g.spot.x) * k; g.spot.y += (g.to.y - g.spot.y) * k; g.spot.r += (g.to.r - g.spot.r) * k;
      // where its orbit has it, as the camera sees it …
      const j = i * 3; m.set(f.P[j] - c.x, f.P[j + 1] - c.y, f.P[j + 2] - c.z);
      let z0 = m.dot(fwd); const far = z0 < f.camera.near * 4; if (far) z0 = Math.max(m.length(), f.camera.near * 4);
      const x0 = far ? 0 : m.dot(right) / (z0 * tan), y0 = far ? 0 : m.dot(up) / (z0 * tan);
      // … and where the audience wants it: so near that it has the wanted size
      const z1 = f.size[i] / (g.spot.r * tan), w = ease(g.w);
      const z = Math.exp(Math.log(z0) * (1 - w) + Math.log(z1) * w), x = (x0 + (g.spot.x - x0) * w) * z * tan, y = (y0 + (g.spot.y - y0) * w) * z * tan;
      f.P[j] = c.x + fwd.x * z + right.x * x + up.x * y; f.P[j + 1] = c.y + fwd.y * z + right.y * x + up.y * y; f.P[j + 2] = c.z + fwd.z * z + right.z * x + up.z * y;
      near = Math.min(near, Math.max(0.01, (z - f.size[i] * 2.5) * 0.5));
    }
    // the far view of the galaxy keeps things this near out of the picture: let them in while the audience lasts
    if (near < f.camera.near) { f.camera.near = near; f.camera.updateProjectionMatrix(); }
  }

  /** Is this body in the audience? Then the index of the body whose surface it wears (its own where it has one), else -1.
   *  In the audience everyone has a matter, so the red of the blocker would only hide who is standing there. */
  const wear = new Map<number, number>();
  function guest(i: number): number {
    const f = last; if (!guests.size || !f) return -1;
    const b = f.u.bodies[i], g = b && guests.get(b.id); if (!g || g.w < 0.02) return -1;
    if (f.looks[i * 10] >= 0) return i;
    let d = wear.get(i);
    if (d === undefined || f.looks[d * 10] < 0) {     // a node without a planet of its own: one of the worlds of this universe, always the same one for it
      const have: number[] = []; for (let k = 0; k < f.u.bodies.length; k++) if (f.looks[k * 10] >= 0) have.push(k);
      d = have.length ? have[Math.floor(b.seed * have.length) % have.length] : i; wear.set(i, d);
    }
    return d;
  }

  (window as unknown as Record<string, unknown>).universeAudienz = { start, stop, next: () => step(1), prev: () => step(-1), /** as if the owner had said it */ hear, /** true: no bot is started, a made-up reply comes back (for trying it out) */ set dry(v: boolean) { dry = v; }, get dry() { return dry; }, interrupt, /** show a file as a bot would */ showFile: (node: string, path: string) => addShown([{ node, path }]), get state() { return { active, real, optio, over, stage, speaker, at, total: list.length, now: list[at] ?? null, guests: [...guests.values()].map((g) => ({ id: g.id, w: +g.w.toFixed(2), in: g.in })), mic: micOk, label: who.textContent, shown: shown.map((f) => `${f.node}/${f.path}`), showing }; } };
  return { place, guest };
}
