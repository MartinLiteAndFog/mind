// Voice-first Claude in Mind. The voice ring is a small fixed button at the bottom of the screen (#vc-mini),
// subtitles below it (last sentence clear, the one before greyed, the third barely visible), and an invisible
// text zone with a blinking caret for the rare typed question. While Claude works the owner node spins green.
// Server: /api/claude/* (Claude + Mind tools), /api/stt (Whisper/ElevenLabs), /api/tts (ElevenLabs Flash).
import { tr } from '../core/i18n.ts';

type Msg = { role: 'user' | 'assistant'; content: string; at?: number };
type Settings = { hasKey: boolean; key: string; model: string; models: { id: string; label: string }[]; stt: string };
type Phase = 'idle' | 'listening' | 'thinking' | 'speaking';
export type VoiceBridge = { refresh: () => void; select: (id: string) => void; setBusy: (b: boolean) => void };

const STORE = 'mind-claude-chat-clean-v1';
const CSS = `
#global-dock{display:none!important}
#voice-ring{cursor:pointer}
#voice-ring .vr-hit{fill:#fafaf7;fill-opacity:.9}
#voice-ring .vr-line{fill:none;stroke:#2b2b2b;stroke-opacity:.5;stroke-width:1.4;transform-box:fill-box;transform-origin:center;
  transform:scale(calc(1 + var(--lv,0) * .1));transition:stroke .5s,stroke-opacity .5s}
#voice-ring .vr-halo{fill:none;stroke:#d97757;stroke-opacity:.10;stroke-width:9;filter:blur(3px);transform-box:fill-box;transform-origin:center;
  transform:scale(calc(1 + var(--lv,0) * .14));animation:vr-glow 6s ease-in-out infinite;transition:stroke .6s}
#voice-ring .vr-orbit{fill:none;stroke:#2b2b2b;stroke-opacity:.28;stroke-width:1;stroke-linecap:round;stroke-dasharray:1 9 14 9 1 40;
  transform-box:fill-box;transform-origin:center;animation:vr-ccw 28s linear infinite;transition:stroke .6s,stroke-opacity .6s}
#voice-ring:hover .vr-line{stroke-opacity:.75}
@keyframes vr-ccw{to{transform:rotate(-360deg)}}
@keyframes vr-glow{0%,100%{stroke-opacity:.07}50%{stroke-opacity:.16}}
#voice-ring.listening .vr-line{stroke:#d97757;stroke-opacity:.9}
#voice-ring.listening .vr-halo{stroke-opacity:.22;animation:none}
#voice-ring.listening .vr-orbit{stroke:#d97757;stroke-opacity:.45;animation-duration:14s}
#voice-ring.thinking .vr-orbit{stroke:#1db954;stroke-opacity:.6;animation-duration:3s}
#voice-ring.thinking .vr-halo{stroke:#1db954}
#voice-ring.speaking .vr-line{stroke-opacity:.8}
#voice-ring.speaking .vr-halo{stroke:#2b2b2b;stroke-opacity:.12;animation:none}
#voice-ring.speaking .vr-orbit{stroke-opacity:.45;animation-duration:10s}
#vc-layer{position:fixed;inset:0;z-index:11;pointer-events:none}
#vc-layer svg{position:absolute;inset:0;width:100%;height:100%;overflow:visible}
#vc-layer .vp{position:absolute;pointer-events:auto;background:#fffffff5;border:1px solid #e4e2dc;border-radius:14px;box-shadow:0 10px 36px #0002;
  padding:14px 16px;max-height:72vh;overflow:auto;font:14px/1.5 system-ui,-apple-system,sans-serif;color:#2b2b2b}
#vc-layer .vp table{border-collapse:collapse;width:100%}#vc-layer .vp td,#vc-layer .vp th{border-bottom:1px solid #eee;padding:4px 6px;text-align:left}
#vc-layer .vp img{max-width:100%;border-radius:8px}
#vc-layer .vp .x{position:absolute;right:10px;top:6px;cursor:pointer;color:#aaa}
#vc-layer .vn{position:absolute;transform:translate(-50%,calc(-100% - 14px));background:#2b2b2b;color:#fff;font:12.5px/1.35 system-ui,sans-serif;
  padding:5px 9px;border-radius:8px;max-width:240px;box-shadow:0 4px 14px #0003}
#vc-layer .vn:after{content:'';position:absolute;left:50%;bottom:-5px;margin-left:-5px;border:5px solid transparent;border-bottom:0;border-top-color:#2b2b2b}
@keyframes vc-pulse{0%,100%{stroke-opacity:.9}50%{stroke-opacity:.35}}
#vc-mini{position:fixed;z-index:12;left:50%;bottom:10px;transform:translateX(-50%);width:44px;height:44px;cursor:pointer}
#vc-mini[hidden]{display:none}
#vc-mini svg{width:100%;height:100%;overflow:visible}
#vc-zone{position:fixed;z-index:4;left:50%;bottom:54px;width:min(560px,calc(100vw - 40px));transform:translateX(-50%);cursor:text;padding:6px 10px 4px;
  font:16px/1.45 system-ui,-apple-system,sans-serif;color:#2b2b2b;text-align:center}
#vc-zone .sub{transition:opacity .4s;margin:2px 0;text-shadow:0 0 6px #fafaf7,0 0 12px #fafaf7,0 0 2px #fafaf7}
#vc-zone .sub.me{font-style:italic;color:#7a7a7a}
#vc-zone .sub.err{color:#b4412c;font-size:13.5px}
#vc-zone .s0{opacity:1}#vc-zone .s1{opacity:.42}#vc-zone .s2{opacity:.14}
#vc-zone .typed{position:relative;min-height:24px;margin-top:6px}
#vc-zone textarea{width:100%;border:0;outline:0;background:transparent;resize:none;text-align:center;font:inherit;color:inherit;
  caret-color:#d97757;padding:0;overflow:hidden;height:24px}
#vc-zone .caret{position:absolute;left:calc(50% - 1px);top:2px;width:2px;height:20px;border-radius:1px;background:#d97757;pointer-events:none;animation:vc-blink 1.1s step-end infinite}
#vc-zone .caret[hidden]{display:none}
@keyframes vc-blink{0%{opacity:1}50%{opacity:0}100%{opacity:1}}
#vc-zone .more{display:inline-block;margin-top:2px;font-size:12px;color:#9a9a9a;cursor:pointer;user-select:none}
#vc-zone .more:hover{color:#555}
#vc-full{position:fixed;z-index:13;left:50%;transform:translateX(-50%);bottom:20px;width:min(620px,calc(100vw - 40px));max-height:58vh;overflow:auto;
  background:#fafaf7f2;backdrop-filter:blur(6px);border:1px solid #e4e2dc;border-radius:14px;padding:14px 16px;box-shadow:0 10px 40px #0002;
  font:14.5px/1.5 system-ui,-apple-system,sans-serif;color:#2b2b2b}
#vc-full[hidden],#vc-card[hidden]{display:none}
#vc-full .m{margin:0 0 10px;white-space:pre-wrap}
#vc-full .m.user{color:#7a7a7a;font-style:italic}
#vc-full .fh{position:sticky;top:-14px;background:#fffffff5;padding:4px 0;display:flex;gap:8px;align-items:center;margin-bottom:8px;font-size:12px;color:#888}
#vc-full .fh .sp{flex:1}#vc-full .fh b{cursor:pointer;font-weight:500}#vc-full .fh b:hover{color:#2b2b2b}
#vc-card{position:fixed;z-index:13;right:22px;top:70px;width:min(380px,calc(100vw - 44px));max-height:70vh;overflow:auto;background:#fff;
  border:1px solid #e4e2dc;border-radius:14px;box-shadow:0 10px 40px #0002;padding:14px 16px;font:14px/1.5 system-ui,-apple-system,sans-serif}
#vc-card h4{margin:0 22px 6px 0;font-size:15px}#vc-card img{max-width:100%;border-radius:8px;margin:6px 0}
#vc-card .x{position:absolute;right:12px;top:9px;cursor:pointer;color:#999}
#vc-card p{margin:0 0 8px;white-space:pre-wrap}
#vc-model{position:fixed;z-index:12;right:16px;bottom:12px;font:12px system-ui,sans-serif;color:#a0a0a0;cursor:pointer;user-select:none}
#vc-model:hover{color:#555}
#vc-keybox{margin-top:8px;display:flex;gap:6px;justify-content:center}
#vc-keybox input{width:260px;padding:6px 9px;border:1px solid #d9d6ce;border-radius:8px;font:13px system-ui}
`;

let bridge: VoiceBridge;
let settings: Settings | null = null;
let msgs: Msg[] = [];
let subs: { text: string; cls: string }[] = [];
let phase: Phase = 'idle';
let conversation = false, busy = false, fullOpen = false;
let stream: MediaStream | null = null, actx: AudioContext | null = null, micAn: AnalyserNode | null = null, outAn: AnalyserNode | null = null;
let recorder: MediaRecorder | null = null;
let abortChat: AbortController | null = null;
let lvSmooth = 0;
let turnId = 0; // bumped by silence(): a running answer must not speak afterwards
let speakQueue: Promise<Blob | null>[] = [], speakTexts: string[] = [], speaking = false, curAudio: HTMLAudioElement | null = null, speakGen = 0;

const $ = (id: string) => document.getElementById(id)!;
const esc = (s: string) => s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]!));
const ring = () => document.querySelector('#vc-mini #voice-ring');

function save() { try { localStorage.setItem(STORE, JSON.stringify(msgs.slice(-60))); } catch { /* */ } }
/** Short-term memory = the current conversation only: the run of messages with no pause over 20 min, max 16.
 *  Older talk stays in the transcript to read, but Claude no longer gets it (lasting things live in Zep). */
const GAP = 20 * 60000;
function context(): Msg[] {
  const out: Msg[] = []; let next = Date.now();
  for (let i = msgs.length - 1; i >= 0 && out.length < 16; i--) {
    const at = msgs[i].at ?? 0;
    if (next - at > GAP) break;
    out.unshift({ role: msgs[i].role, content: msgs[i].content }); next = at;
  }
  while (out.length && out[0].role !== 'user') out.shift();
  return out;
}
function load() { try { msgs = JSON.parse(localStorage.getItem(STORE) ?? '[]'); } catch { msgs = []; } }

function setPhase(p: Phase) {
  phase = p;
  (window as unknown as { __voicePhase?: string }).__voicePhase = p;
  document.querySelectorAll('#voice-ring').forEach((r) => r.setAttribute('class', p));
  bridge.setBusy(p === 'thinking' || (busy && p !== 'listening'));
}

// ---------- subtitles ----------
function pushSub(text: string, cls = '') { subs.push({ text, cls }); subs = subs.slice(-3); renderSubs(); }
function renderSubs() {
  const el = document.getElementById('vc-subs'); if (!el) return;
  const last = subs.slice(-3);
  el.innerHTML = last.map((s, i) => `<div class="sub ${s.cls} s${last.length - 1 - i}">${esc(s.text)}</div>`).join('');
  const more = document.getElementById('vc-more');
  if (more) more.hidden = !msgs.length;
  if (fullOpen) renderFull();
}
function renderFull() {
  const f = $('vc-full'); f.hidden = !fullOpen;
  const more = document.getElementById('vc-more'); if (more) more.textContent = fullOpen ? tr('Gespräch zuklappen ⌃', 'Collapse conversation ⌃') : tr('ganzes Gespräch ⌄', 'whole conversation ⌄');
  if (!fullOpen) return;
  // Sits above the typing zone and the voice button, so both stay reachable while the panel is open.
  const z = document.getElementById('vc-zone'); f.style.bottom = `${Math.max(64, innerHeight - (z?.getBoundingClientRect().top ?? innerHeight - 64) + 4)}px`;
  f.innerHTML = `<div class="fh"><span>${tr('Gespräch', 'Conversation')}</span><span class="sp"></span><b id="vc-new">${tr('Neu beginnen', 'Start over')}</b><b id="vc-fclose">${tr('Zuklappen ✕', 'Collapse ✕')}</b></div>${msgs.map((m) => `<div class="m ${m.role}">${esc(m.content)}</div>`).join('') || `<div class="m user">${tr('Noch nichts gesagt.', 'Nothing said yet.')}</div>`}`;
  f.scrollTop = f.scrollHeight;
  $('vc-fclose').onclick = () => { fullOpen = false; renderFull(); };
  $('vc-new').onclick = () => { if (busy) return; msgs = []; subs = []; save(); renderSubs(); renderFull(); };
}
const err = (t: string) => pushSub(t, 'err');

// ---------- display tool ----------
function uiAction(a: { node?: string; title?: string; text?: string; image_url?: string; link?: string; clear?: boolean } & Record<string, unknown>): string {
  const W = window as unknown as { __voiceView?: (x: Record<string, unknown>) => string; __voiceState?: () => string };
  let done = '';
  try { done = W.__voiceView?.(a) ?? tr('Bildschirmsteuerung nicht verfügbar', 'Screen control not available'); } catch (e) { done = `${tr('Fehler', 'Error')}: ${(e as Error).message}`; }
  const c = $('vc-card');
  if (a.clear) { c.hidden = true; done += tr(' · Karte ausgeblendet', ' · card hidden'); }
  else if (a.title || a.text || a.image_url || a.link) { showCard(a); done += tr(' · Karte angezeigt', ' · card shown'); }
  return `${done || tr('nichts geändert', 'nothing changed')}. ${tr('Bildschirm jetzt', 'Screen now')}: ${W.__voiceState?.() ?? '?'}`;
}
function showCard(a: { title?: string; text?: string; image_url?: string; link?: string }) {
  const c = $('vc-card');
  const safe = (u?: string) => (u && /^https?:\/\//.test(u) ? u : '');
  c.innerHTML = `<span class="x" id="vc-cx">✕</span>${a.title ? `<h4>${esc(a.title)}</h4>` : ''}${safe(a.image_url) ? `<img src="${esc(safe(a.image_url))}" alt="">` : ''}${a.text ? a.text.split(/\n{2,}/).map((p) => `<p>${esc(p)}</p>`).join('') : ''}${safe(a.link) ? `<p><a href="${esc(safe(a.link))}" target="_blank" rel="noopener">${esc(safe(a.link))}</a></p>` : ''}`;
  c.hidden = false;
  $('vc-cx').onclick = () => (c.hidden = true);
}

// ---------- free drawing layer (tool "zeichnen") ----------
type DrawItem = { id: string; type: 'panel' | 'note' | 'arrow' | 'ring'; html?: string; position?: string; width?: number; node?: string; text?: string; from_node?: string; to_node?: string; label?: string; color?: string };
const drawn = new Map<string, DrawItem>();
const ALLOWED = new Set('div p span b strong i em u br h1 h2 h3 h4 ul ol li table thead tbody tr th td img a small code pre hr figure figcaption svg g path circle rect line polyline polygon text tspan defs lineargradient radialgradient stop ellipse title'.split(' '));
const ATTRS = new Set('style class href src alt width height viewbox d cx cy r rx ry x y x1 y1 x2 y2 points fill stroke stroke-width stroke-dasharray stroke-linecap opacity fill-opacity stroke-opacity transform text-anchor dominant-baseline font-size font-weight offset stop-color colspan rowspan id gradientunits'.split(' '));
function sanitize(html: string): string {
  const doc = new DOMParser().parseFromString(`<div>${html}</div>`, 'text/html');
  const walk = (el: Element) => {
    for (const c of [...el.children]) {
      if (!ALLOWED.has(c.tagName.toLowerCase())) { c.remove(); continue; }
      for (const at of [...c.attributes]) {
        const n = at.name.toLowerCase(), v = at.value;
        if (!ATTRS.has(n) || /javascript:|expression\(|url\(\s*['"]?\s*(?!data:image|https:)/i.test(v)) c.removeAttribute(at.name);
        else if (n === 'href' && !/^https?:\/\//.test(v)) c.removeAttribute(at.name);
        else if (n === 'src' && !/^(https:\/\/|data:image\/)/.test(v)) c.removeAttribute(at.name);
      }
      if (c.tagName.toLowerCase() === 'a') { c.setAttribute('target', '_blank'); c.setAttribute('rel', 'noopener'); }
      walk(c);
    }
  };
  const root = doc.body.firstElementChild!; walk(root);
  return root.innerHTML;
}
function nodeRect(id?: string): DOMRect | null {
  if (!id) return null;
  const g = document.querySelector(`#nodes [data-node="${window.CSS.escape(id)}"]`);
  const dot = g?.querySelector('.dot, circle') ?? g;
  const r = dot?.getBoundingClientRect();
  return r && r.width ? r : null;
}
function drawAction(a: { add?: DrawItem[]; remove?: string[]; clear?: boolean }): string {
  if (a.clear) drawn.clear();
  for (const id of a.remove ?? []) drawn.delete(id);
  for (const it of a.add ?? []) if (it?.id && it.type) drawn.set(it.id, { ...it, html: it.html ? sanitize(it.html) : undefined });
  renderLayer();
  const missing = [...drawn.values()].filter((it) => it.type !== 'panel').flatMap((it) => [it.node, it.from_node, it.to_node]).filter((id): id is string => !!id && !nodeRect(id));
  return tr(`Zeichenebene: ${drawn.size ? [...drawn.values()].map((it) => `${it.type} „${it.id}“`).join(', ') : 'leer'}${missing.length ? `. Nicht sichtbar (nicht auf dem Bildschirm): ${[...new Set(missing)].join(', ')} – erst mit ui_anzeigen dorthin` : ''}`,
    `Drawing layer: ${drawn.size ? [...drawn.values()].map((it) => `${it.type} "${it.id}"`).join(', ') : 'empty'}${missing.length ? `. Not visible (not on screen): ${[...new Set(missing)].join(', ')} – go there with ui_anzeigen first` : ''}`);
}
function renderLayer() {
  const L = $('vc-layer');
  const panels = [...drawn.values()].filter((it) => it.type === 'panel');
  L.querySelectorAll('.vp').forEach((el) => { if (!drawn.has((el as HTMLElement).dataset.id!)) el.remove(); });
  for (const p of panels) {
    let el = L.querySelector(`.vp[data-id="${window.CSS.escape(p.id)}"]`) as HTMLElement | null;
    if (!el) { el = document.createElement('div'); el.className = 'vp'; el.dataset.id = p.id; L.appendChild(el); }
    el.innerHTML = `<span class="x" title="${tr('schließen', 'close')}">✕</span>${p.html ?? ''}`;
    (el.querySelector('.x') as HTMLElement).onclick = () => { drawn.delete(p.id); renderLayer(); };
    const w = Math.min(innerWidth - 40, p.width ?? 380);
    Object.assign(el.style, { width: `${w}px`, left: '', right: '', top: '', bottom: '', transform: '' });
    const pos = p.position ?? 'right';
    if (pos === 'left') Object.assign(el.style, { left: '20px', top: '70px' });
    else if (pos === 'top') Object.assign(el.style, { left: '50%', top: '60px', transform: 'translateX(-50%)' });
    else if (pos === 'bottom') Object.assign(el.style, { left: '50%', bottom: '20px', transform: 'translateX(-50%)' });
    else if (pos === 'center') Object.assign(el.style, { left: '50%', top: '50%', transform: 'translate(-50%,-50%)' });
    else Object.assign(el.style, { right: '20px', top: '70px' });
  }
}
/** Node-bound items follow the map every frame. */
function layerFrame() {
  const L = document.getElementById('vc-layer'); if (!L) return;
  const svg = L.querySelector('svg')!;
  let out = '';
  L.querySelectorAll('.vn').forEach((el) => { if (!drawn.has((el as HTMLElement).dataset.id!)) el.remove(); });
  for (const it of drawn.values()) {
    const col = it.color && /^#?[\w(),.% ]+$/.test(it.color) ? it.color : '#d97757';
    if (it.type === 'ring') { const r = nodeRect(it.node); if (r) out += `<circle cx="${r.left + r.width / 2}" cy="${r.top + r.height / 2}" r="${r.width / 2 + 10}" fill="none" stroke="${col}" stroke-width="3" style="animation:vc-pulse 1.6s ease-in-out infinite;filter:drop-shadow(0 0 6px ${col})"/>`; }
    if (it.type === 'arrow') {
      const a = nodeRect(it.from_node), b = nodeRect(it.to_node);
      if (a && b) {
        const ax = a.left + a.width / 2, ay = a.top + a.height / 2, bx = b.left + b.width / 2, by = b.top + b.height / 2;
        const d = Math.hypot(bx - ax, by - ay) || 1, ux = (bx - ax) / d, uy = (by - ay) / d;
        const sx = ax + ux * (a.width / 2 + 6), sy = ay + uy * (a.height / 2 + 6), ex = bx - ux * (b.width / 2 + 10), ey = by - uy * (b.height / 2 + 10);
        const mx = (sx + ex) / 2 - uy * d * 0.18, my = (sy + ey) / 2 + ux * d * 0.18;
        out += `<path d="M${sx},${sy} Q${mx},${my} ${ex},${ey}" fill="none" stroke="${col}" stroke-width="2.5" marker-end="url(#vc-ah)"/>`;
        if (it.label) out += `<text x="${mx}" y="${my}" text-anchor="middle" font-size="13" fill="${col}" style="paint-order:stroke;stroke:#fafaf7;stroke-width:5px">${esc(it.label)}</text>`;
      }
    }
    if (it.type === 'note') {
      let el = L.querySelector(`.vn[data-id="${window.CSS.escape(it.id)}"]`) as HTMLElement | null;
      const r = nodeRect(it.node);
      if (!el) { el = document.createElement('div'); el.className = 'vn'; el.dataset.id = it.id; L.appendChild(el); }
      el.textContent = it.text ?? ''; el.hidden = !r;
      if (r) { el.style.left = `${r.left + r.width / 2}px`; el.style.top = `${r.top}px`; }
    }
  }
  svg.innerHTML = `<defs><marker id="vc-ah" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="#d97757"/></marker></defs>${out}`;
}

// ---------- operate any visible control (tool "app_bedienen") ----------
const CTRL = 'button, a[href], [data-a], [data-c], [data-r], [data-act], [data-fold], [data-steps], [data-rename], input, select, textarea, [role="button"], .seg > span, .opt, summary';
function visible(el: Element) {
  const r = el.getBoundingClientRect();
  if (r.width < 2 || r.height < 2 || r.bottom < 0 || r.top > innerHeight || r.right < 0 || r.left > innerWidth) return false;
  for (let e: Element | null = el; e; e = e.parentElement) { if ((e as HTMLElement).hidden) return false; const cs = getComputedStyle(e); if (cs.display === 'none' || cs.visibility === 'hidden' || Number(cs.opacity) === 0) return false; }
  return true;
}
function labelOf(el: Element) {
  const h = el as HTMLInputElement;
  const t = el.getAttribute('aria-label') || el.getAttribute('title') || (h.placeholder ? `${tr('Feld', 'Field')}: ${h.placeholder}` : '') || (el.textContent ?? '').replace(/\s+/g, ' ').trim() || h.value || el.getAttribute('data-a') || el.getAttribute('data-c') || el.getAttribute('data-r') || '';
  return t.slice(0, 70);
}
function where(el: Element) {
  const box = el.closest('#hud, #pop, #cockpit, #rules, #reader, [id^="connection"], [id^="network"], [id^="orbit"], #plane-btn, #rotor');
  return box ? `#${box.id}` : '';
}
function appAction(a: { action?: string; ref?: string; text?: string; value?: string; enter?: boolean; key?: string; filter?: string }): string {
  const act = a.action ?? 'list';
  if (act === 'list') {
    document.querySelectorAll('[data-vref]').forEach((e) => e.removeAttribute('data-vref'));
    const f = (a.filter ?? '').toLowerCase(); let n = 0; const lines: string[] = [];
    for (const el of document.querySelectorAll(CTRL)) {
      if (el.closest('#vc-zone, #vc-layer, #vc-full, #vc-card, #vc-model, #vc-mini, #nodes') || !visible(el)) continue;
      const lab = labelOf(el); if (!lab) continue;
      const tag = el.tagName.toLowerCase(), kind = tag === 'input' || tag === 'textarea' ? tr('Feld', 'Field') : tag === 'select' ? tr('Auswahl', 'Select') : tr('Knopf', 'Button');
      const line = `${where(el)} ${kind} ${tr(`„${lab}“`, `"${lab}"`)}${tag === 'select' ? ` [${[...(el as HTMLSelectElement).options].slice(0, 12).map((o) => o.text).join(' | ')}]` : ''}${(el as HTMLElement).classList.contains('on') || el.getAttribute('aria-pressed') === 'true' ? tr(' (aktiv)', ' (active)') : ''}`;
      if (f && !line.toLowerCase().includes(f)) continue;
      const ref = `r${++n}`; el.setAttribute('data-vref', ref); lines.push(`${ref}: ${line.trim()}`);
      if (n >= 140) break;
    }
    return lines.length ? `${tr('Sichtbare Bedienelemente (ref: Ort Art „Beschriftung“)', 'Visible controls (ref: place type "label")')}:\n${lines.join('\n')}` : tr('Keine passenden sichtbaren Bedienelemente.', 'No matching visible controls.');
  }
  if (act === 'key') { const k = a.key ?? 'Escape'; document.dispatchEvent(new KeyboardEvent('keydown', { key: k, bubbles: true })); return tr(`Taste ${k} gedrückt.`, `Pressed key ${k}.`); }
  const el = a.ref ? document.querySelector(`[data-vref="${window.CSS.escape(a.ref)}"]`) as HTMLElement | null : null;
  if (!el) return tr(`Element ${a.ref} nicht gefunden – erst action=list aufrufen (die refs gelten nur bis zur nächsten Liste).`, `Element ${a.ref} not found – call action=list first (refs are only valid until the next list).`);
  const lab = labelOf(el);
  if (act === 'click') {
    const r = el.getBoundingClientRect(), o = { bubbles: true, clientX: r.left + r.width / 2, clientY: r.top + r.height / 2 };
    el.dispatchEvent(new PointerEvent('pointerdown', o)); el.dispatchEvent(new PointerEvent('pointerup', o)); el.click();
    return tr(`„${lab}“ geklickt.`, `Clicked "${lab}".`);
  }
  if (act === 'type') {
    const i = el as HTMLInputElement; i.focus(); i.value = a.text ?? ''; i.dispatchEvent(new Event('input', { bubbles: true })); i.dispatchEvent(new Event('change', { bubbles: true }));
    if (a.enter) i.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', bubbles: true }));
    return tr(`In „${lab}“ geschrieben${a.enter ? ' und Enter gedrückt' : ''}.`, `Typed into "${lab}"${a.enter ? ' and pressed Enter' : ''}.`);
  }
  if (act === 'select') {
    const sel = el as HTMLSelectElement; const o = [...sel.options].find((x) => x.value === a.value || x.text === a.value || x.text.toLowerCase().includes(String(a.value ?? '').toLowerCase()));
    if (!o) return tr(`Option „${a.value}“ gibt es in „${lab}“ nicht.`, `Option "${a.value}" does not exist in "${lab}".`);
    sel.value = o.value; sel.dispatchEvent(new Event('change', { bubbles: true })); sel.dispatchEvent(new Event('input', { bubbles: true }));
    return tr(`In „${lab}“ „${o.text}“ gewählt.`, `Selected "${o.text}" in "${lab}".`);
  }
  return tr(`Unbekannte Aktion ${act}.`, `Unknown action ${act}.`);
}

// ---------- screenshot (tool "bildschirm_ansehen", on demand only) ----------
async function screenshot(): Promise<{ result: string; image?: string }> {
  try {
    const { default: h2c } = await import('html2canvas-pro');
    const scale = Math.min(1, 1280 / innerWidth);
    const canvas = await h2c(document.body, { scale, backgroundColor: '#fafaf7', logging: false, width: innerWidth, height: innerHeight, x: scrollX, y: scrollY });
    return { result: `${tr('Bildschirmfoto', 'Screenshot')} (${canvas.width}×${canvas.height}).`, image: canvas.toDataURL('image/jpeg', 0.72).split(',')[1] };
  } catch (e) { return { result: `${tr('Bildschirmfoto ging nicht', 'Screenshot failed')}: ${(e as Error).message}` }; }
}

// ---------- speaking (sentence by sentence while Claude is still writing) ----------
function enqueueSentence(text: string) {
  text = text.trim(); if (!text) return;
  const gen = speakGen;
  speakTexts.push(text);
  speakQueue.push(fetch('/api/tts', { method: 'POST', body: JSON.stringify({ text, fast: true }) })
    .then(async (r) => { if (r.status === 200) return r.blob(); if (r.status === 502 && gen === speakGen) err(`${tr('Stimme', 'Voice')}: ${(await r.json()).error}`); return null; })
    .catch(() => null));
  if (!speaking) playLoop();
}
async function playLoop() {
  speaking = true; const gen = speakGen;
  while (speakQueue.length && gen === speakGen) {
    const blob = await speakQueue.shift()!; const text = speakTexts.shift()!;
    if (gen !== speakGen) break;
    setPhase('speaking'); pushSub(text);
    if (blob) {
      curAudio = new Audio(URL.createObjectURL(blob));
      try { if (actx) { const src = actx.createMediaElementSource(curAudio); outAn = actx.createAnalyser(); outAn.fftSize = 512; src.connect(outAn); outAn.connect(actx.destination); } } catch { outAn = null; }
      await new Promise<void>((res) => { const a = curAudio!; a.onended = a.onerror = a.onpause = () => res(); a.play().catch(() => res()); });
      curAudio = null; outAn = null;
    } else {
      // No Mac voice: if ElevenLabs fails, the sentence stays readable as a subtitle.
      await new Promise((res) => setTimeout(res, Math.min(6000, 600 + text.length * 55)));
    }
  }
  if (gen !== speakGen) return;
  speaking = false;
  afterTurn();
}
function stopSpeaking() { speakGen++; speakQueue = []; speakTexts = []; curAudio?.pause(); try { speechSynthesis.cancel(); } catch { /* */ } speaking = false; }
function afterTurn() {
  if (busy || speaking) return;
  if (conversation) startListening(); else setPhase('idle');
}

// ---------- Claude ----------
async function ask(text: string) {
  text = text.trim();
  if (!text || busy) return;
  if (!settings?.hasKey) { showKeyBox(); return; }
  stopSpeaking();
  busy = true;
  msgs.push({ role: 'user', content: text, at: Date.now() }); save();
  if (conversation) setTimeout(() => startListening(true), 0); // you can talk over Claude
  pushSub(text, 'me');
  setPhase('thinking');
  let answer = '', pending = '', error = '';
  const myTurn = turnId;
  const flush = (all: boolean) => {
    if (myTurn !== turnId) return;
    for (;;) {
      const m = pending.match(/^([\s\S]*?[.!?…:;])(\s+)/) ?? pending.match(/^([\s\S]*?)\n+/);
      if (!m || (!all && m[1].trim().length < 2)) break;
      enqueueSentence(m[1]); pending = pending.slice(m[0].length);
    }
    if (all && pending.trim()) { enqueueSentence(pending); pending = ''; }
  };
  abortChat = new AbortController();
  try {
    const r = await fetch('/api/claude/chat', { method: 'POST', signal: abortChat.signal, body: JSON.stringify({ messages: context(), cleanSession: true, model: settings.model, screen: (window as unknown as { __voiceState?: () => string }).__voiceState?.() ?? '' }) });
    const reader = r.body!.getReader(); const dec = new TextDecoder(); let buf = '';
    for (;;) {
      const { value, done } = await reader.read();
      if (done) break;
      buf += dec.decode(value, { stream: true });
      let i;
      while ((i = buf.indexOf('\n\n')) >= 0) {
        const line = buf.slice(0, i); buf = buf.slice(i + 2);
        if (!line.startsWith('data: ')) continue;
        const ev = JSON.parse(line.slice(6));
        if (myTurn !== turnId) continue;
        if (ev.t === 'delta') { answer += ev.d; pending += ev.d; flush(false); }
        else if (ev.t === 'ui') {
          const reply = (b: { result: string; image?: string }) => fetch('/api/claude/ui-result', { method: 'POST', body: JSON.stringify({ id: ev.id, ...b }) }).catch(() => {});
          if (ev.kind === 'bildschirm_ansehen') screenshot().then(reply);
          else if (ev.kind === 'zeichnen') reply({ result: drawAction(ev.action) });
          else if (ev.kind === 'app_bedienen') { let r = ''; try { r = appAction(ev.action); } catch (e) { r = `${tr('Fehler', 'Error')}: ${(e as Error).message}`; } setTimeout(() => reply({ result: r }), ev.action?.action === 'list' ? 0 : 350); }
          else reply({ result: uiAction(ev.action) });
        }
        else if (ev.t === 'changed') bridge.refresh();
        else if (ev.t === 'error') error = ev.error;
        else if (ev.t === 'done') console.info('[voice]', ev.model, `erstes Wort ${ev.firstMs} ms, gesamt ${ev.totalMs} ms`, ev.usage);
      }
    }
  } catch (e) { if ((e as Error).name !== 'AbortError') error = `${tr('Verbindung', 'Connection')}: ${(e as Error).message}`; }
  if (myTurn !== turnId) return;
  abortChat = null;
  flush(true);
  answer = answer.trim();
  if (answer) { msgs.push({ role: 'assistant', content: answer, at: Date.now() }); save(); }
  if (myTurn !== turnId) return; // silenced meanwhile
  if (error) err(error);
  busy = false;
  if (!speaking) afterTurn(); else setPhase('speaking');
}

// ---------- listening ----------
function level(a: AnalyserNode | null) {
  if (!a) return 0;
  const d = new Uint8Array(a.fftSize); a.getByteTimeDomainData(d);
  let s = 0; for (const v of d) { const x = (v - 128) / 128; s += x * x; }
  return Math.sqrt(s / d.length);
}
function frame() {
  // The voice button is anchored to the bottom of the screen in every view, never to the map.
  const mini = document.getElementById('vc-mini');
  if (mini) mini.hidden = false;
  const r = (mini?.querySelector('#voice-ring') ?? null) as SVGElement | null;
  if (r) {
    const l = phase === 'listening' ? Math.min(1, level(micAn) * 6) : phase === 'speaking' ? Math.min(1, level(outAn) * 4) : 0;
    lvSmooth = lvSmooth * 0.86 + l * 0.14; // calm, no flicker
    r.style.setProperty('--lv', lvSmooth.toFixed(3));
  }
  if (drawn.size) layerFrame(); else { const sv = document.querySelector('#vc-layer svg'); if (sv && sv.innerHTML) sv.innerHTML = ''; }
  requestAnimationFrame(frame);
}

async function ensureMic(): Promise<boolean> {
  if (stream) return true;
  try {
    stream = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: true, autoGainControl: true, channelCount: 1, sampleRate: 48000 } });
    actx ??= new AudioContext();
    micAn = actx.createAnalyser(); micAn.fftSize = 1024; actx.createMediaStreamSource(stream).connect(micAn);
    return true;
  } catch (e) { err(tr(`Mikrofon nicht freigegeben (${(e as Error).name}). Bitte erlauben und den Ring nochmal antippen.`, `Microphone not allowed (${(e as Error).name}). Please allow it and tap the ring again.`)); return false; }
}

/** Listening. barge=true: runs while Claude thinks/speaks; only when you clearly talk does it interrupt Claude
 *  and become the real recording (your first words are kept). */
let listenCtl: { live: boolean; discard: boolean } | null = null;
// A sentence that sounds unfinished ("… und zwar", "… dass", trailing comma) is held, and listening goes on.
let pendingText = '', pendingTries = 0;
const UNFINISHED = /(,|\b(und|oder|aber|dass|weil|wenn|ob|also|zwar|nämlich|sondern|denn|die|der|das|den|dem|ein|eine|einen|mit|von|zu|zum|zur|für|auf|in|im|an|am|bei|nach|über|ähm|äh|ehm|hm|mal|so|wie|was|wo|ich|du|er|sie|wir|ist|sind|bitte))\s*$/i;
function unfinished(t: string) { const x = t.trim(); return UNFINISHED.test(x.replace(/[.…]+$/, '')) || (!/[.!?]$/.test(x) && x.split(/\s+/).length >= 6); }
function startListening(barge = false) {
  if (!stream || !conversation) return;
  if (!barge && busy) return;
  if (!settings?.stt) { if (!barge) browserRecognition(); return; }
  if (recorder && listenCtl) {
    if (!barge && !listenCtl.live) { listenCtl.discard = true; recorder.stop(); recorder = null; } // Claude finished: drop the watch recording (it holds Claude's voice)
    else return;
  }
  const mime = ['audio/webm;codecs=opus', 'audio/webm', 'audio/mp4'].find((m) => MediaRecorder.isTypeSupported(m)) ?? '';
  const rec = new MediaRecorder(stream, { ...(mime ? { mimeType: mime } : {}), audioBitsPerSecond: 128000 }); recorder = rec;
  const ctl = { live: !barge, discard: false }; listenCtl = ctl;
  const chunks: Blob[] = [];
  rec.ondataavailable = (e) => e.data.size && chunks.push(e.data);
  let spoke = false, loudSince = 0, quietSince = 0, started = performance.now();
  const vad = setInterval(() => {
    const l = level(micAn), now = performance.now();
    if (!ctl.live) {
      // watching while Claude talks: interrupt only on clear, sustained speech (echo stays below)
      if (l > 0.022) { loudSince ||= now; if (now - loudSince > 100) { ctl.live = true; spoke = true; started = now; interrupt(); } } else loudSince = 0;
      return;
    }
    if (l > 0.028) { if (!spoke) started = now; spoke = true; quietSince = 0; }
    else if (spoke) { quietSince ||= now; if (now - quietSince > 1700 && now - started > 500 && rec.state === 'recording') rec.stop(); }
    else if (pendingText && now - started > 3500 && rec.state === 'recording') { ctl.discard = true; rec.stop(); flushPending(); } // you stopped after a half sentence: send it
    if (now - started > 90000 && rec.state === 'recording') rec.stop();
  }, 40);
  rec.onstop = async () => {
    clearInterval(vad);
    if (recorder === rec) recorder = null;
    if (listenCtl === ctl) listenCtl = null;
    if (ctl.discard || !ctl.live) return;
    if (!conversation) return setPhase('idle');
    if (!spoke) return startListening();
    setPhase('thinking');
    const blob = new Blob(chunks, { type: rec.mimeType || 'audio/webm' });
    try {
      const j = await (await fetch('/api/stt', { method: 'POST', headers: { 'Content-Type': blob.type }, body: blob })).json();
      if (j.error) { err(j.error); conversation = false; return setPhase('idle'); }
      console.info('[voice] Spracherkennung', j.engine, `${j.ms} ms`, j.text);
      if (!j.text || /^\W*$/.test(j.text)) return pendingText ? flushPending() : startListening();
      const text = (pendingText ? `${pendingText} ${j.text}` : j.text).trim();
      if (unfinished(j.text) && pendingTries < 2) { pendingText = text; pendingTries++; showPending(text); return startListening(); }
      pendingText = ''; pendingTries = 0;
      ask(text);
    } catch (e) { err(`${tr('Spracherkennung', 'Speech recognition')}: ${(e as Error).message}`); conversation = false; setPhase('idle'); }
  };
  rec.start(200);
  if (!barge) setPhase('listening');
}
function flushPending() { const t = pendingText; pendingText = ''; pendingTries = 0; if (t && conversation) ask(t); else startListening(); }
function showPending(t: string) { const el = document.getElementById('vc-caret'); el?.setAttribute('title', t); console.info('[voice] Satz unfertig, höre weiter:', t); }
/** You started talking while Claude thinks or speaks: Claude stops at once, your words are being recorded. */
function interrupt() {
  turnId++;
  abortChat?.abort();
  stopSpeaking();
  busy = false;
  setPhase('listening');
}

type Rec = { lang: string; interimResults: boolean; continuous: boolean; onresult: (e: { results: ArrayLike<ArrayLike<{ transcript: string }>> }) => void; onend: () => void; onerror: (e: { error: string }) => void; start(): void; stop(): void };
let brec: Rec | null = null;
function browserRecognition() {
  const W = window as unknown as { SpeechRecognition?: new () => Rec; webkitSpeechRecognition?: new () => Rec };
  const Ctor = W.SpeechRecognition ?? W.webkitSpeechRecognition;
  if (!Ctor) { err(tr('Keine Spracherkennung eingerichtet.', 'No speech recognition set up.')); conversation = false; return setPhase('idle'); }
  brec = new Ctor(); brec.lang = tr('de-DE', 'en-US'); brec.interimResults = false; brec.continuous = false;
  let text = '';
  brec.onresult = (e) => { text = Array.from(e.results).map((r) => r[0].transcript).join(''); };
  brec.onerror = (e) => { if (e.error !== 'no-speech') err(`${tr('Spracherkennung', 'Speech recognition')}: ${e.error}`); };
  brec.onend = () => { brec = null; if (!conversation) return setPhase('idle'); if (text.trim()) ask(text); else startListening(); };
  brec.start(); setPhase('listening');
}

/** Ring = switch. Off → listen and talk. Anything going on (listening, thinking, speaking) → total silence. */
async function ringTap() {
  if (conversation || busy || speaking || phase !== 'idle') { silence(); return; }
  if (!settings?.hasKey) { showKeyBox(); return; }
  actx ??= new AudioContext(); await actx.resume();
  if (!(await ensureMic())) return;
  conversation = true;
  startListening();
}
function silence() {
  turnId++;
  conversation = false;
  pendingText = ''; pendingTries = 0;
  abortChat?.abort();
  stopSpeaking();
  if (listenCtl) listenCtl.discard = true;
  if (recorder?.state === 'recording') recorder.stop();
  recorder = null;
  brec?.stop();
  busy = false;
  setPhase('idle');
}

// ---------- settings ----------
async function loadSettings() {
  try { settings = await (await fetch('/api/claude/settings')).json(); } catch { settings = null; }
  const m = $('vc-model');
  m.textContent = settings ? `${settings.models.find((x) => x.id === settings!.model)?.label ?? ''} · ${settings.stt === 'whisper' ? tr('Whisper lokal', 'Whisper local') : settings.stt === 'elevenlabs' ? 'ElevenLabs' : settings.stt || 'Browser'}` : '';
  m.title = tr('Modell wechseln (Haiku → Sonnet → Opus)', 'Switch model (Haiku → Sonnet → Opus)');
}
function showKeyBox() {
  err(tr('Claude-API-Schlüssel fehlt.', 'Claude API key missing.'));
  const z = $('vc-zone');
  if (document.getElementById('vc-keybox')) return;
  const d = document.createElement('div'); d.id = 'vc-keybox';
  d.innerHTML = `<input id="vc-key" type="password" placeholder="sk-ant-… (console.anthropic.com)"><button id="vc-keysave">${tr('Speichern', 'Save')}</button>`;
  z.appendChild(d);
  $('vc-keysave').onclick = async () => {
    const v = ($('vc-key') as HTMLInputElement).value.trim(); if (!v) return;
    await fetch('/api/claude/settings', { method: 'PUT', body: JSON.stringify({ apiKey: v }) });
    d.remove(); loadSettings(); pushSub(tr('Schlüssel gespeichert.', 'Key saved.'));
  };
}

// ---------- mount ----------
export function installVoiceChat(b: VoiceBridge) {
  bridge = b;
  const style = document.createElement('style'); style.textContent = CSS; document.head.appendChild(style);
  const zone = document.createElement('div'); zone.id = 'vc-zone';
  zone.innerHTML = `<div id="vc-subs"></div><div class="typed"><textarea id="vc-in" rows="1" aria-label="${tr('Claude schreiben', 'Write to Claude')}" spellcheck="false"></textarea><span class="caret" id="vc-caret"></span></div><span class="more" id="vc-more" hidden>${tr('ganzes Gespräch ⌄', 'whole conversation ⌄')}</span>`;
  const full = document.createElement('div'); full.id = 'vc-full'; full.hidden = true;
  const card = document.createElement('div'); card.id = 'vc-card'; card.hidden = true;
  const model = document.createElement('div'); model.id = 'vc-model';
  // Small stand-in ring for views without the owner circle (e.g. Connections).
  const mini = document.createElement('div'); mini.id = 'vc-mini'; mini.hidden = true; mini.title = tr('Sprechen an/aus', 'Voice on/off');
  mini.innerHTML = '<svg viewBox="-30 -30 60 60"><g id="voice-ring" class="idle"><circle class="vr-hit" r="30"></circle><circle class="vr-halo" r="20"></circle><circle class="vr-orbit" r="23"></circle><circle class="vr-line" r="20"></circle></g></svg>';
  const layer = document.createElement('div'); layer.id = 'vc-layer'; layer.innerHTML = '<svg></svg>';
  document.body.append(layer, zone, full, card, model, mini);
  load(); renderSubs();
  const inp = $('vc-in') as HTMLTextAreaElement, caret = $('vc-caret');
  const caretVis = () => (caret.hidden = document.activeElement === inp || !!inp.value);
  zone.addEventListener('click', (e) => { if ((e.target as Element).closest('#vc-more,#vc-keybox')) return; inp.focus(); caretVis(); });
  inp.addEventListener('focus', caretVis); inp.addEventListener('blur', caretVis);
  inp.addEventListener('input', () => { caretVis(); inp.style.height = 'auto'; inp.style.height = `${Math.min(120, inp.scrollHeight)}px`; });
  inp.addEventListener('keydown', (e) => {
    e.stopPropagation();
    if (e.key === 'Enter' && !e.shiftKey && !e.isComposing) { e.preventDefault(); const v = inp.value; inp.value = ''; inp.style.height = ''; caretVis(); ask(v); }
    if (e.key === 'Escape') inp.blur();
  });
  $('vc-more').onclick = () => { fullOpen = !fullOpen; renderFull(); };
  model.onclick = async () => {
    if (!settings) return;
    const i = settings.models.findIndex((x) => x.id === settings!.model);
    settings = await (await fetch('/api/claude/settings', { method: 'PUT', body: JSON.stringify({ model: settings.models[(i + 1) % settings.models.length].id }) })).json();
    loadSettings();
  };
  // The ring lives in the map SVG (redrawn often), so listen on the document.
  // pointerdown, not click: the map redraws (and replaces the ring) while Claude works, which would swallow the click.
  document.addEventListener('pointerdown', (e) => { if ((e.target as Element).closest?.('#voice-ring')) { e.stopPropagation(); e.preventDefault(); ringTap(); } }, true);
  document.addEventListener('click', (e) => { if ((e.target as Element).closest?.('#voice-ring')) { e.stopPropagation(); e.preventDefault(); } }, true);
  addEventListener('keydown', (e) => { if (e.key === 'Escape' && (conversation || speaking || busy)) silence(); });
  loadSettings();
  requestAnimationFrame(frame);
  setPhase('idle');
}
