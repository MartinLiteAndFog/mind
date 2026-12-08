import { addressesChancellor, CHANCELLOR_ID } from '../core/chancellor.ts';
import './lang.ts';
import { activityLabel } from '../core/activity-label.ts';
import { getLang, OWNER, tr } from '../core/i18n.ts';
import { talkSettings } from './talk-settings.ts';
import { voiceInput } from './voice-input.ts';
// Talking in the universe – the same two conversations as in the 2D map, through the same server endpoints:
//   Mind  → /api/claude/chat   (the general assistant that knows everything in Mind; shares its conversation with the map)
//   Body  → /api/bot/run       (the bot of the selected star/planet answers personally, spoken with its own voice)
// Speech in via /api/stt, speech out via /api/tts (with nodeId = the bot's own voice). Nothing here touches the state
// directly: all changes are made by the server-side bots, exactly as when talking from the map.
type Msg = { role: 'user' | 'assistant'; content: string; at?: number };
type Line = { who: 'me' | 'them' | 'info' | 'err'; text: string };
export interface TalkTarget { id: string; title: string; /** bot that answers for this body (itself or the nearest bot above); null = none */ botId: string | null; botTitle: string }
export interface TalkHost {
  /** what is on screen, as a note for the assistant */ screen(): string;
  chancellor(): TalkTarget | null;
  fly(id: string): boolean; overview(): void;
  /** JPEG of the sky as base64, or null */ shot(): string | null;
  /** something in Mind may have changed: reload */ changed(): void;
  /** earlier conversation with a bot from the Mind state */ thread(botId: string, about: string | null): { threadId: string | null; msgs: Msg[] };
}

const STORE = 'mind-claude-chat-clean-v1'; // same key as the map: one continuous conversation with Mind in both views
const el = <K extends keyof HTMLElementTagNameMap>(tag: K, cls = '', text?: string) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text !== undefined) e.textContent = text; return e; };
const json = (b: unknown) => ({ method: 'POST', body: JSON.stringify(b) });

export function installTalk(host: TalkHost) {
  const panel = document.getElementById('talk')!, btns = document.getElementById('talkbtns')!;
  const head = el('div', 'thead'), title = el('div', 'ttitle'), sub = el('div', 'tsub'), closeBtn = el('button', 'tclose', '×');
  const phaseLabel = el('div', 'tphase'); phaseLabel.setAttribute('role','status');
  const log = el('div', 'tlog'), row = el('div', 'trow'), ta = el('textarea'), micBtn = el('button', 'tmic'), sendBtn = el('button', 'tsend', '↑');
  for (const b of [closeBtn, micBtn, sendBtn]) b.type = 'button';
  micBtn.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="9" y="3" width="6" height="12" rx="3"/><path d="M5 11a7 7 0 0 0 14 0m-7 7v3m-3 0h6"/></svg>';
  ta.rows = 1; ta.spellcheck = false; closeBtn.title = tr('Schließen', 'Close'); micBtn.title = tr('Sprechen', 'Speak'); sendBtn.title = tr('Senden (Enter)', 'Send (Enter)');
  const prefsBtn = el('button', 'tvoice tspeaker'); prefsBtn.type='button';
  prefsBtn.setAttribute('aria-label',tr('Sprachausgabe','Voice output')); prefsBtn.title=tr('Sprachausgabe','Voice output');
  prefsBtn.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 9v6h4l5 4V5L7 9zM15 9a4 4 0 0 1 0 6m2-8a7 7 0 0 1 0 10"/></svg>';
  const names = el('div', 'tnames'); names.append(title, sub);
  const dropdown = el('div','tvoice-menu'); dropdown.append(prefsBtn);
  head.append(names, dropdown, closeBtn); row.append(ta, sendBtn, micBtn); panel.append(head);
  const preferences = talkSettings(prefsBtn, dropdown, () => { hush(); render(); });
  panel.append(log, phaseLabel, row);
  const mindBtn = el('button', 'tb mind adaptive-action'), bodyBtn = el('button', 'tb body adaptive-action');
  for (const b of [mindBtn, bodyBtn]) {
    b.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 11.5a8 8 0 0 1-8 8 9 9 0 0 1-3.5-.7L4 20l1.2-4.1A8 8 0 1 1 20 11.5Z"/><path d="M8 11.5h8M10 14.5h4"/></svg>';
    const tip = el('span', 'adaptive-tooltip'); tip.setAttribute('aria-hidden', 'true'); b.append(tip);
  }
  const describe = (b: HTMLButtonElement, label: string) => {
    b.setAttribute('aria-label', label); b.querySelector('.adaptive-tooltip')!.textContent = label;
  };
  describe(mindBtn, tr('Mit Mind sprechen', 'Talk to Mind'));
  mindBtn.type = bodyBtn.type = 'button'; bodyBtn.hidden = true;
  btns.append(mindBtn);

  let channel: 'mind' | 'body' | null = null, target: TalkTarget | null = null, talkingTo: TalkTarget | null = null;
  let mind: Msg[] = []; try { mind = JSON.parse(localStorage.getItem(STORE) ?? '[]'); } catch { mind = []; }
  const bodyLogs = new Map<string, { lines: Line[]; threadId: string | null }>();
  const extra: Line[] = []; // status lines of the Mind channel (cards, errors) that are not part of the conversation
  let mic: AbortController | null = null, resetSamples: (()=>void) | undefined, transcript: AbortController | null = null;
  let autoListen = false, decoding = false, turn = 0;
  const defaults = {pause:1.3, speed:1, length:'kurz', style:tr('natürlich','natural'), effort:'medium'};
  let pref = {...defaults};
  try { pref = {...defaults, ...JSON.parse(localStorage.getItem('mind-voice-pref') || '{}')}; } catch {}
  for (const [key, label, options] of [
    ['length',tr('Antwortlänge','Answer length'),['Gespräch','kurz','normal','ausführlich']],
    ['effort',tr('Denken','Thinking'),['low','medium','high']],
  ] as const) {
    const select = el('select');
    // the stored values stay German (the server reads them); English only shows other words
    const shown: Record<string, string> = getLang() === 'de' ? {} : { 'Gespräch': 'Conversation', kurz: 'short', ausführlich: 'detailed' };
    for (const option of options) select.add(new Option(shown[option] ?? option, option));
    select.value = pref[key];
    select.onchange = () => { pref[key] = select.value; savePreferences(); };
    preferences.addField(label, select);
  }
  for (const [key, label, min, max, step] of [
    ['pause',tr('Sprechpause (Sek.)','Speech pause (sec.)'),0.5,4,0.1],
    ['speed',tr('Sprechtempo','Speech rate'),0.75,1.5,0.05],
  ] as const) {
    const field = el('input');
    field.type='number'; field.min=String(min); field.max=String(max); field.step=String(step);
    field.value=String(pref[key]);
    field.onchange=()=>{
      if (Number.isFinite(field.valueAsNumber)) pref[key] = Math.max(min, Math.min(max, field.valueAsNumber));
      field.value=String(pref[key]); savePreferences();
    };
    preferences.addField(label, field);
  }
  const style = el('input');
  style.maxLength = 160; style.value = pref.style;
  style.onchange = () => { pref.style = style.value; savePreferences(); };
  preferences.addField(tr('Gesprächsstil', 'Conversation style'), style);
  function savePreferences() {
    try { localStorage.setItem('mind-voice-pref', JSON.stringify(pref)); } catch {}
  }
  let partial: Msg | null = null;
  let busy = false, status = '', abort: AbortController | null = null, runId: string | null = null;
  const settingsReady = fetch('/api/claude/settings').then(r=>r.json()).catch(()=>null);

  // ---------- speaking: sentence by sentence, the bot's own voice when it has one ----------
  let speech = new AbortController();
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  let gen = 0, queue: Promise<Blob | null>[] = [], playing = false, audio: HTMLAudioElement | null = null;
  const say = (text: string, nodeId?: string) => {
    text = text.replace(/[*_#`>]+/g, '').trim();
    if (!preferences.enabled() || !text) return;
    const signal = speech.signal;
    queue.push(fetch('/api/tts', {...json({ text, fast: true, nodeId, ...preferences.output() }),signal}).then(async r=>{
      if(r.status===200)return r.blob();
      if(!r.ok)throw new Error((await r.json()).error || r.statusText);
      return null;
    }).catch(error=>{if(!signal.aborted)notice(tr('Sprachausgabe: ','Voice output: ')+error.message); return null;}));
    if (!playing) void play();
  };
  async function play() {
    playing = true; const g = gen; render();
    while (queue.length && g === gen) {
      const blob = await queue.shift()!;
      if (g !== gen || !blob) continue;
      const current = new Audio(URL.createObjectURL(blob)); audio = current; current.playbackRate=pref.speed;
      await new Promise<void>((res) => { const a = current; a.onended = a.onerror = a.onpause = () => res(); a.play().catch(() => res()); });
      URL.revokeObjectURL(current.src); if (audio === current) audio = null;
    }
    if (g !== gen) return; playing = false; render();
  }
  const hush = () => { gen++; speech.abort(); speech = new AbortController(); queue = []; const current = audio; audio = null; current?.pause(); playing = false; };
  /** feed text as it streams in; returns the rest that is not a whole sentence yet */
  const sentences = (pending: string, all: boolean, nodeId?: string): string => {
    for (;;) {
      const m = pending.match(/^([\s\S]*?[.!?…:;])(\s+)/) ?? pending.match(/^([\s\S]*?)\n+/);
      if (!m) break;
      say(m[1], nodeId); pending = pending.slice(m[0].length);
    }
    if (all && pending.trim()) { say(pending, nodeId); pending = ''; }
    return pending;
  };

  // ---------- view ----------
  const bodyLog = (t: TalkTarget) => {
    let l = bodyLogs.get(t.id);
    if (!l) {
      const th = t.botId ? host.thread(t.botId, t.botId === t.id ? null : t.id) : { threadId: null, msgs: [] };
      l = { threadId: th.threadId, lines: th.msgs.map((m) => ({ who: m.role === 'user' ? 'me' as const : 'them' as const, text: m.content })) };
      bodyLogs.set(t.id, l);
    }
    return l;
  };
  function render() {
    panel.hidden = !channel;
    panel.dataset.channel = channel ?? '';
    document.body.classList.toggle('talking', !!channel);
    mindBtn.classList.toggle('on', channel === 'mind'); bodyBtn.classList.toggle('on', channel === 'body');
    bodyBtn.hidden = !target?.botId;
    if (target?.id === CHANCELLOR_ID) target = {...target, title:target.botTitle};
    if (target) { describe(bodyBtn, tr(`Mit ${target.title} direkt reden`, `Talk directly to ${target.title}`)); }
    const phase = playing ? 'speaking' : busy || decoding ? 'thinking' : resetSamples && autoListen ? 'listening' : 'idle';
    row.dataset.mode = autoListen ? 'voice' : 'text';
    row.dataset.phase = phase;
    micBtn.setAttribute('aria-pressed',String(autoListen));
    micBtn.setAttribute('aria-label',autoListen ? tr('Zur Texteingabe wechseln','Switch to typing') : tr('Zur Spracheingabe wechseln','Switch to speaking'));
    micBtn.title = micBtn.getAttribute('aria-label')!;
    ta.inert = sendBtn.inert = autoListen;
    panel.dataset.mic = resetSamples && autoListen ? 'on' : 'off';
    phaseLabel.textContent = ({speaking:tr('Spricht','Speaking'),thinking:status || tr('Denkt nach','Thinking'),listening:tr('Hört zu','Listening'),idle:autoListen ? tr('Mikrofon startet …','Microphone starting …') : ''})[phase];
    sendBtn.textContent = busy || playing ? '■' : '↑'; sendBtn.title = busy || playing ? tr('Stopp','Stop') : tr('Senden (Enter)','Send (Enter)');
    if (!channel) return;
    const t = talkingTo;
    title.textContent = channel === 'mind' ? 'Mind' : t?.title ?? '';
    sub.textContent = channel === 'mind' ? tr('weiß über alles Bescheid','knows about everything') : !t?.botId ? tr('kein Bot zuständig','no bot in charge') : t.botId === t.id ? tr('antwortet persönlich','answers in person') : tr(`es antwortet ${t.botTitle}`, `${t.botTitle} answers`);
    ta.placeholder = channel === 'mind' ? tr('Mind etwas fragen oder auftragen …','Ask Mind something or give it a task …') : tr(`${t?.title ?? ''} etwas sagen …`, `Say something to ${t?.title ?? ''} …`);
    const lines: Line[] = channel === 'mind' ? [...mind.slice(-14).map((m) => ({ who: m.role === 'user' ? 'me' as const : 'them' as const, text: m.content })), ...extra.slice(-3)] : t ? bodyLog(t).lines.slice(-14) : [];
    const kids: HTMLElement[] = lines.map((l) => el('div', 'tm ' + l.who, l.text));
    if (!lines.length) kids.push(el('div', 'tm info', channel === 'mind' ? tr('Frag Mind nach allem, was hier zu sehen ist – es kann dich auch hinfliegen.','Ask Mind about anything you see here – it can also fly you there.') : tr('Noch kein Gespräch. Schreib oder sprich.','No conversation yet. Type or speak.')));
    
    log.replaceChildren(...kids);
    log.scrollTop = log.scrollHeight;
  }
  const open = (c: 'mind' | 'body') => {
    if (c === 'body' && !target) return;
    if (channel === c && (c === 'mind' || talkingTo?.id === target?.id)) { closeConversation(); return; }
    preferences.close(); resetConversation(); channel = c; if (c === 'body') talkingTo = target;
    preferences.openChannel(c === 'body' ? talkingTo?.botId ?? null : null);
    render(); ta.focus({preventScroll:true});
  };

  // ---------- Mind (general assistant) ----------
  function uiEvent(ev: { id: string; kind: string; action?: Record<string, unknown> & { camera?: Record<string, unknown>; highlight?: string[] } }) {
    const reply = (b: { result: string; image?: string }) => fetch('/api/claude/ui-result', json({ id: ev.id, ...b })).catch(() => {});
    if (ev.kind === 'bildschirm_ansehen') { const image = host.shot(); return void reply(image ? { result: tr('Bildschirmfoto der Universum-Ansicht.','Screenshot of the universe view.'), image } : { result: tr('Bildschirmfoto ging nicht.','The screenshot did not work.') }); }
    if (ev.kind !== 'ui_anzeigen') return void reply({ result: tr('Das geht in der Universum-Ansicht nicht (nur in der 2D-Karte). Hier gibt es: Körper anfliegen, herauszoomen, Karte mit Text zeigen. Sag dem Nutzer das kurz.', `That does not work in the universe view (only in the 2D map). Here you can: fly to bodies, zoom out, show a card with text. Tell ${OWNER()} briefly.`) });
    const a = ev.action ?? {}, done: string[] = [];
    const id = [a.camera?.fly_to, a.camera?.follow, a.node, a.highlight?.[0]].find((x): x is string => typeof x === 'string' && !!x);
    if (id) done.push(host.fly(id) ? tr(`zu ${id} geflogen`, `flew to ${id}`) : tr(`Knoten ${id} nicht gefunden`, `node ${id} not found`));
    else if (a.camera?.reset || a.zoom === 'fit' || a.zoom === 'out') { host.overview(); done.push(tr('herausgezoomt', 'zoomed out')); }
    if (typeof a.title === 'string' || typeof a.text === 'string') { extra.push({ who: 'info', text: [a.title, a.text, typeof a.link === 'string' && /^https:\/\//.test(a.link) ? a.link : ''].filter(Boolean).join('\n') }); done.push(tr('Karte gezeigt', 'card shown')); }
    void reply({ result: tr(`${done.join(' · ') || 'In der Universum-Ansicht gibt es nur Anfliegen, Herauszoomen und Textkarten'}. Bildschirm jetzt: ${host.screen()}`, `${done.join(' · ') || 'The universe view only has flying to bodies, zooming out and text cards'}. Screen now: ${host.screen()}`) });
  }
  function mindContext(): Msg[] {
    const out: Msg[] = []; let next = Date.now();
    for (let i = mind.length - 1; i >= 0 && out.length < 16; i--) {
      const m = mind[i]; const at = m.at ?? 0;
      if (next - at > 20 * 60000) break;
      out.unshift(m); next = at;
    }
    while (out[0]?.role === 'assistant') out.shift();
    return out;
  }
  async function askMind(text: string, token: number) {
    const settings = await settingsReady;
    if (token !== turn) return;
    if (!settings?.hasKey) { extra.push({ who: 'err', text: tr('Der Claude-API-Schlüssel fehlt. Bitte einmal in der Karte über den Mind-Knopf hinterlegen.', 'The Claude API key is missing. Please add it once in the map via the Mind button.') }); return; }
    mind.push({ role: 'user', content: text, at: Date.now() });
    const answer: Msg = { role: 'assistant', content: '', at: Date.now() };
    let pending = '', error = '', shown = false;
    abort = new AbortController();
    try {
      const r = await fetch('/api/claude/chat', { ...json({ messages: mindContext(), cleanSession: true, model: settings.model, screen: host.screen(), voicePreferences:{length:pref.length,style:pref.style,effort:pref.effort} }), signal: abort.signal });
      if (!r.ok) throw new Error('HTTP '+r.status);
      const reader = r.body!.getReader(), dec = new TextDecoder(); let buf = '';
      for (;;) {
        const { value, done } = await reader.read();
        if (done) break;
        buf += dec.decode(value, { stream: true });
        let i;
        while ((i = buf.indexOf('\n\n')) >= 0) {
          const line = buf.slice(0, i); buf = buf.slice(i + 2);
          if (!line.startsWith('data: ')) continue;
          const ev = JSON.parse(line.slice(6));
          if (token !== turn) continue;
          if (ev.t === 'delta') { answer.content += ev.d; if (!shown) { mind.push(answer); partial = answer; shown = true; } pending = sentences(pending + ev.d, false); render(); }
          else if (ev.t === 'ui') uiEvent(ev);
          else if (ev.t === 'changed') host.changed();
          else if (ev.t === 'error') error = ev.error;
        }
      }
    } catch (e) { if ((e as Error).name !== 'AbortError') error = tr(`Verbindung: ${(e as Error).message}`, `Connection: ${(e as Error).message}`); }
    if (token !== turn) return;
    abort = null; partial = null;
    sentences(pending, true);
    answer.content = answer.content.trim(); answer.at = Date.now();
    if (error) extra.push({ who: 'err', text: error });
    try { localStorage.setItem(STORE, JSON.stringify(mind.filter((m) => m.content).slice(-60))); } catch { /* full */ }
  }

  // ---------- a body's own bot ----------
  async function askBody(t: TalkTarget, text: string, spoken: boolean, token: number) {
    const l = bodyLog(t);
    l.lines.push({ who: 'me', text });
    if (!t.botId) { l.lines.push({ who: 'err', text: tr('Für diesen Körper ist kein Bot zuständig.', 'No bot is in charge of this body.') }); return; }
    try {
      const r = await fetch('/api/bot/run', json({ nodeId: t.botId, text: text + (getLang() !== 'de'   // the markers [Gesprächsmodus: …] / [Gesprächsstil: …] stay: activity-label.ts strips them from what is shown
        ? (pref.length==='Gespräch' ? '\n[Gesprächsmodus: Answer in English, as a turn in a conversation. Yes or no if that is enough, otherwise one sentence. No report, no list. Go into detail only when I say "explain".]' : '\n[Gesprächsstil: '+pref.style+'; answer length: '+(({kurz:'short',ausführlich:'detailed'} as Record<string,string>)[pref.length] ?? pref.length)+'; answer in English]')
        : pref.length==='Gespräch' ? '\n[Gesprächsmodus: Antworte als Zug im Gespräch. Ja oder Nein, wenn das genügt, sonst ein Satz. Kein Bericht, keine Aufzählung. Ausführlich nur, wenn ich „erklär mir“ sage.]' : '\n[Gesprächsstil: '+pref.style+'; Antwortlänge: '+pref.length+']'), threadId: l.threadId, via: spoken ? 'stimme' : 'text', about: t.botId === t.id ? null : t.id }));
      if (!r.ok) throw new Error(await r.text());
      let run = await r.json() as { id: string; threadId: string; status: string; reply?: string; error?: string; steps?: { text: string }[] };
      if (token !== turn) { void fetch('/api/bot/cancel', json({runId:run.id})); return; }
      runId = run.id; l.threadId = run.threadId; host.changed();
      while (token === turn && run.status === 'läuft' && runId === run.id) {
        status = activityLabel(run.steps?.at(-1)?.text, getLang()); render();
        await new Promise((res) => setTimeout(res, 1500));
        if (token !== turn) return;
        const all = await (await fetch('/api/bot/runs')).json() as typeof run[];
        run = all.find((x) => x.id === run.id) ?? run;
      }
      if (token !== turn || runId !== run.id) return;
      if (run.status === 'fertig' && run.reply) { l.lines.push({ who: 'them', text: run.reply.trim() }); sentences(run.reply, true, t.botId); }
      else l.lines.push({ who: 'err', text: run.error || tr('Der Lauf ist ohne Antwort zu Ende gegangen.', 'The run ended without an answer.') });
    } catch (e) { if (token !== turn) return; l.lines.push({ who: 'err', text: tr(`Nicht gesendet: ${(e as Error).message}`, `Not sent: ${(e as Error).message}`) }); }
    if (token === turn) runId = null; host.changed();
  }

  async function send(text: string, spoken = false) {
    text = text.trim(); if (!text || !channel) return;
    if (busy || playing) interrupt();
    if (addressesChancellor(text) && (channel !== 'body' || talkingTo?.id !== CHANCELLOR_ID)) {
      const recipient = host.chancellor();
      if (recipient) {
        channel = 'body'; talkingTo = recipient;
        preferences.openChannel(recipient.botId);
      }
    }
    transcript?.abort(); transcript = null; decoding = false; resetSamples?.();
    const token = ++turn; hush(); busy = true; status = ''; render();

    if (channel === 'mind') await askMind(text, token); else if (talkingTo) await askBody(talkingTo, text, spoken, token);
    if (token !== turn) return;
    busy = false; status = ''; render();
  }
  function interrupt() {
    if (partial) { mind = mind.filter(m=>m!==partial); partial=null; }
    ++turn; hush(); abort?.abort(); abort = null;
    if (runId) { void fetch('/api/bot/cancel', json({ runId })); runId = null; }
    busy = false; status = '';
  }
  function stop() { interrupt(); render(); }
  function closeMic() {
    autoListen=false; mic?.abort(); mic=null; resetSamples=undefined;
    transcript?.abort(); transcript=null; decoding=false;
    micBtn.style.removeProperty('--voice-level');
  }
  function focusText() {
    if (autoListen) { closeMic(); render(); }
    ta.focus({preventScroll:true});
  }
  function resetConversation() {
    closeMic(); interrupt();
  }
  function closeConversation() { preferences.close(); resetConversation(); channel=null; render(); }
  function notice(text:string) {
    const line:Line={who:'err',text};
    if(channel==='body' && talkingTo) bodyLog(talkingTo).lines.push(line); else extra.push(line);
    render();
  }
  async function listen() {
    const input = new AbortController(); mic=input;
    try {
      const reset = await voiceInput(input.signal,{
        mode:()=>decoding?'muted':busy||playing?'barge':'waiting',
        preferences:()=>pref,
        sensitivity:preferences.sensitivity,
        level:v=>micBtn.style.setProperty('--voice-level',String(v)),
        interrupt:()=>{interrupt(); render();},
        utterance:audio=>void transcribe(audio),
      });
      if(!input.signal.aborted){resetSamples=reset;render();}
    } catch(e) {
      if(input.signal.aborted)return;
      autoListen=false;notice(tr('Mikrofon: ','Microphone: ')+(e as Error).message);
    }
  }
  async function transcribe(audio:Blob) {
    const request=new AbortController(); transcript=request; decoding=true; render();
    try {
      const response=await fetch('/api/stt',{method:'POST',headers:{'Content-Type':audio.type},body:audio,signal:request.signal});
      const result=await response.json();
      if(request.signal.aborted)return;
      if(!response.ok || result.error)throw new Error(result.error||response.statusText);
      if(result.text?.trim())void send(result.text,true);
    } catch(e){if(!request.signal.aborted)notice(tr('Spracherkennung: ','Speech recognition: ')+(e as Error).message);}
    finally{if(transcript===request){transcript=null;decoding=false;render();}}
  }
  mindBtn.onclick = () => open('mind'); bodyBtn.onclick = () => open('body');
  closeBtn.onclick = closeConversation;
  micBtn.onclick = () => {
    if (autoListen) { focusText(); return; }
    autoListen = true;
    render();
    void listen();
  };
  sendBtn.onclick = () => { if (ta.value.trim()) { const v=ta.value; ta.value=''; ta.style.height=''; void send(v); } else if(busy||playing) stop(); };
  ta.addEventListener('input', () => { ta.style.height = 'auto'; ta.style.height = `${Math.min(120, ta.scrollHeight)}px`; });
  ta.addEventListener('keydown', (e) => {
    e.stopPropagation();
    if (e.key === 'Enter' && !e.shiftKey && !e.isComposing) { e.preventDefault(); const v = ta.value; ta.value = ''; ta.style.height = ''; void send(v); }
    if (e.key === 'Escape') { if (busy || playing) stop(); else ta.blur(); }
  });
  render();

  return {
    directButton: bodyBtn,
    focusText,
    get voiceRim() {
      if (channel !== 'body' || talkingTo?.id !== target?.id) return 0;
      if (!playing || !audio || audio.paused || audio.ended || audio.currentTime <= 0) return 0.18;
      return reducedMotion.matches ? 0.85 : 0.78 + 0.22 * Math.sin(audio.currentTime * 5.2);
    },
    /** the selected body changed (null = nothing selected): shows or hides the second button */
    setBody(t: TalkTarget | null) { if (t?.id === target?.id) return; if(channel==="body" && talkingTo?.id!==t?.id)closeConversation(); target = t; render(); },
    /** fresh state arrived: conversations that are not open are read again from Mind next time */
    refreshed() { for (const id of [...bodyLogs.keys()]) if (!(busy && talkingTo?.id === id) && !(channel === 'body' && talkingTo?.id === id)) bodyLogs.delete(id); },
  };
}
