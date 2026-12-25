import type {OrbitLeader} from './orbit-labels.ts';
// A marked body: one click marks, it does not fly there (the double click does). While a body is marked, the way from
// the owner in the middle out to it is drawn across the view from above, and a row of small round buttons sits at the
// body: show the way, unfold what orbits it, fly there. Talking to it is the talk button, which main.ts puts beside them.
//
// A contact (a person under Network) gets more: "Über <Name> sprechen" – the owner talks with the network bot ABOUT the
// person, never with a played person – and small signs for a direct message (Mind to Mind), mail, WhatsApp and LinkedIn. A sign whose detail is
// missing is pale; a click asks for it once and stores it on the contact (the only thing this file ever writes, and only
// what the owner typed himself).
//
// Draws on its own 2D layer above the sky, from the screen positions main.ts has worked out anyway.
import type { Body, Universe } from './model.ts';
import { tr } from '../core/i18n.ts';
import { dmOpen, dmState } from './direct.ts';

export interface MarkFrame {
  /** ms */ now: number; u: Universe; /** per body: x, y on screen (css px), depth (≤ 0 = behind the camera), radius in px */ screen: Float32Array;
  w: number; h: number; /** the marked body, -1 for none */ selected: number; /** is this a world with a sky? */ on: boolean; leaders?:OrbitLeader[]; blackHole?:boolean;
}

const CSS = `
.mark-box { display:flex; flex-direction:column; align-items:center; gap:7px; }
.mark-row { display:flex; gap:7px; justify-content:center; }
.mark-sep { width:1px; margin:6px 2px; background:color-mix(in srgb,var(--accent) 35%,transparent); }
.mark-b.none { opacity:.42; border-style:dashed; }
.mark-b i { position:absolute; right:-4px; top:-4px; min-width:15px; height:15px; box-sizing:border-box; padding:0 4px; border-radius:8px; font:600 10px/15px system-ui; text-align:center; background:#a9f3ff; color:#052235; }
.mark-b i[hidden] { display:none; }
.mark-b[hidden], .mark-sep[hidden], .mark-about[hidden] { display:none; }
.mark-b.mark-about { color:#f3e2c4; background:color-mix(in srgb,#caa46a 18%,var(--panel)); border-color:#caa46a; }
.mark-b.mark-about:hover { border-color:#f3d9aa; background:color-mix(in srgb,#caa46a 35%,var(--panel)); }
.mark-b { width:34px; height:34px; border-radius:50%; display:grid; place-items:center; padding:0; cursor:pointer; color:var(--text); background:var(--panel); border:1px solid color-mix(in srgb,var(--accent) 35%,transparent); backdrop-filter:blur(12px); -webkit-backdrop-filter:blur(12px); transition:border-color .18s, background .18s, transform .18s; position:relative; }
.mark-b:hover, .mark-b:focus-visible { z-index:21; border-color:var(--accent); transform:scale(1.07); }
.mark-b.on { background:color-mix(in srgb,var(--accent) 30%,var(--panel)); border-color:var(--accent); }
.mark-b svg { width:17px; height:17px; fill:none; stroke:currentColor; stroke-width:1.6; stroke-linecap:round; stroke-linejoin:round; }
.mark-b span { position:absolute; left:50%; top:calc(100% + 9px); z-index:20; transform:translateX(-50%) scaleX(.85); opacity:0; pointer-events:none; white-space:nowrap; font-size:11.5px; padding:4px 9px; border-radius:999px; background:var(--panel); border:1px solid color-mix(in srgb,var(--accent) 25%,transparent); transition:opacity .16s, transform .16s; }
.mark-b:hover span, .mark-b:focus-visible span { opacity:1; transform:translateX(-50%) scaleX(1); }
`;
const ICON = {
  way: '<svg viewBox="0 0 20 20"><circle cx="4" cy="15.5" r="1.8"/><circle cx="16" cy="4.5" r="1.8"/><path d="M5.6 14.4C9 12 7 8.5 10.2 7.6c1.8-.5 3 .2 4.4-2"/></svg>',
  open: '<svg viewBox="0 0 20 20"><circle cx="10" cy="10" r="2"/><path d="M10 8V3.2M10 12v4.8M8 10H3.2M12 10h4.8"/><circle cx="10" cy="2.6" r=".9"/><circle cx="10" cy="17.4" r=".9"/><circle cx="2.6" cy="10" r=".9"/><circle cx="17.4" cy="10" r=".9"/></svg>',
  dm: '<svg viewBox="0 0 20 20"><path d="M4.600 3.600h10.800a1.800 1.800 0 0 1 1.800 1.800v6.400a1.800 1.800 0 0 1-1.800 1.800H9.800L6.200 16.800v-3.200H4.600a1.800 1.800 0 0 1-1.800-1.800V5.400a1.800 1.800 0 0 1 1.800-1.800z"/><path d="M6.800 8.600v.1M10 8.600v.1M13.200 8.600v.1" stroke-width="2"/></svg>',
  mail: '<svg viewBox="0 0 20 20"><rect x="2.8" y="4.8" width="14.4" height="10.4" rx="1.8"/><path d="m3.4 6 6.6 5 6.6-5"/></svg>',
  wa: '<svg viewBox="0 0 20 20"><path d="M10 2.8a7.2 7.2 0 0 0-6.2 10.9L3 17l3.4-.8A7.2 7.2 0 1 0 10 2.8z"/><path d="M7.4 7.2c-.3 1.200.6 2.800 1.800 3.900 1.100 1 2.400 1.600 3.400 1.400l.5-1.300-1.500-.8-.7.7c-.8-.3-1.700-1.200-2-2l.7-.7-.8-1.500z"/></svg>',
  li: '<svg viewBox="0 0 20 20"><rect x="2.8" y="2.8" width="14.4" height="14.4" rx="2.4"/><path d="M6.4 8.6v5M6.4 6.1v.1M9.6 13.600v-5M9.600 10.800c0-1.400 1-2.200 2.100-2.200s1.900.8 1.900 2.200v2.800"/></svg>',
  about: '<svg viewBox="0 0 20 20"><circle cx="7" cy="7.4" r="2.600"/><path d="M2.600 15.600c.4-2.400 2.200-3.800 4.400-3.800 1.200 0 2.300.4 3.100 1.200"/><path d="M12 9.400h5.400v4.400h-2.600l-1.600 1.600v-1.600H12z"/></svg>',
  fly: '<svg viewBox="0 0 20 20"><path d="M3.5 10.5 16.5 4l-4.6 12.6-2.3-5.2z"/><path d="M9.6 11.4 16.5 4"/></svg>',
};
const WARM = '255,234,200';

type Contact = { email?: string; emails?: string[]; phone?: string; linkedin?: string };
type Reach = 'mail' | 'whatsapp' | 'linkedin';

export function installMark(opts: { /** fly to this body */ fly(i: number): void; /** open the talk with the network bot about this contact */ about(i: number): void; /** a short word to the owner */ note(text: string): void }) {
  const style = document.createElement('style'); style.textContent = CSS; document.head.appendChild(style);
  const sky = document.getElementById('sky') as HTMLCanvasElement, cv = document.createElement('canvas'), g = cv.getContext('2d')!;
  cv.style.cssText = 'position:fixed;inset:0;width:100%;height:100%;pointer-events:none;display:none'; sky.after(cv);
  let way = true, open = false, forId = '', shown = false;
  // ---------- the way to a person runs over people, not over the folders of the tree ----------
  // One knows a person through another person: node.connectionVia names that one, and the lines between people (the
  // edges that are not the tree) say who knows whom. Read once from /api/state (GET only) and again every two minutes.
  let ties: Map<string, Set<string>> | null = null, tiesAt = 0, tiesBusy = false; const wayOf = new Map<string, { ids: number[]; known: boolean }>();
  async function loadTies(u: Universe) {
    if (tiesBusy) return; tiesBusy = true;
    try {
      const st = await (await fetch('/api/state')).json() as { edges?: { from: string; to: string; primary?: boolean }[] }, next = new Map<string, Set<string>>();
      const person = (id: string) => { const i = u.byId.get(id); return i !== undefined && (i === 0 || u.bodies[i].kind === 'person'); };
      const tie = (a: string, b: string) => { if (a === b || !person(a) || !person(b)) return; (next.get(a) ?? next.set(a, new Set()).get(a)!).add(b); (next.get(b) ?? next.set(b, new Set()).get(b)!).add(a); };
      for (const e of st.edges ?? []) if (!e.primary) tie(e.from, e.to);
      ties = next; wayOf.clear();
    } catch { /* server away: try again later */ } finally { tiesBusy = false; tiesAt = performance.now(); }
  }
  const viaOf = (u: Universe, id: string): string | null => { const i = u.byId.get(id), v = i === undefined ? null : (u.bodies[i].node as { connectionVia?: string | null }).connectionVia ?? null, j = v ? u.byId.get(v) : undefined; return v && j !== undefined && j !== i && u.bodies[j].kind === 'person' ? v : null; };
  /** the way from the owner to a person, as bodies; known = false: nobody knows how they met, the line is drawn directly and dashed */
  function peopleWay(u: Universe, b: Body): { ids: number[]; known: boolean } | null {
    if (!ties) return null;
    const hit = wayOf.get(b.id); if (hit) return hit;
    const owner = u.bodies[0].id, chain: string[] = [b.id], seen = new Set(chain); let known = true;
    // through whom one knows them, and through whom that one, … until someone the owner knows himself
    const follow = () => { for (let v = viaOf(u, chain[chain.length - 1]); v && !seen.has(v); v = viaOf(u, v)) { chain.push(v); seen.add(v); } };
    follow();
    if (chain.length === 1 && !ties.get(b.id)?.has(owner)) {
      // nobody named: the shortest way over the lines between people, to the owner or to someone whose way is known
      const from = new Map<string, string>([[b.id, '']]), queue = [b.id]; let end = '';
      while (queue.length && !end) { const x = queue.shift()!; for (const y of ties.get(x) ?? []) { if (from.has(y)) continue; from.set(y, x); if (y === owner || viaOf(u, y) || ties.get(y)?.has(owner)) { end = y; break; } queue.push(y); } }
      if (end) { const back: string[] = []; for (let x = end; x && x !== b.id; x = from.get(x)!) back.unshift(x); for (const x of back) if (x !== owner) { chain.push(x); seen.add(x); } follow(); }
      else known = false;
    }
    const ids = [0, ...chain.reverse().map((id) => u.byId.get(id)).filter((i): i is number => i !== undefined && i !== 0)], out = { ids, known };
    wayOf.set(b.id, out); return out;
  }
  const box = document.createElement('div'); box.className = 'mark-box';
  const row = document.createElement('div'); row.className = 'mark-row'; box.append(row);
  const btn = (icon: string, tip: string, click: () => void) => { const b = document.createElement('button'); b.type = 'button'; b.className = 'mark-b'; b.innerHTML = icon + `<span>${tip}</span>`; b.setAttribute('aria-label', tip); b.onclick = (e) => { e.stopPropagation(); click(); paint(); }; row.append(b); return b; };
  let target = -1, person: Body | null = null;
  const wayB = btn(ICON.way, tr('Weg von dir hierher', 'The way from you to here'), () => { way = !way; }), openB = btn(ICON.open, tr('Aufklappen: was hier kreist', 'Unfold: what orbits here'), () => { open = !open; }), flyB = btn(ICON.fly, tr('Hinfliegen (Doppelklick)', 'Fly there (double-click)'), () => { if (target >= 0) opts.fly(target); });
  const paint = () => { wayB.classList.toggle('on', way); openB.classList.toggle('on', open); };
  // ---------- a contact: reach the person, or talk about the person ----------
  const sep = document.createElement('div'); sep.className = 'mark-sep'; row.append(sep);
  // direct message, Mind to Mind (direct.ts): on every contact, pale while the person has no connected Mind
  const dmB = btn(ICON.dm, tr('Direktnachricht', 'Direct message'), () => { if (person && !dmOpen(person.id, dmB)) opts.note(tr(`${person.node.title} ist noch nicht per Mind verbunden.`, `${person.node.title} is not connected via Mind yet.`)); });
  const dmN = document.createElement('i'); dmN.hidden = true; dmB.append(dmN);
  const paintDm = () => {
    dmB.hidden = !person; if (!person) return;
    const s = dmState(person.id), name = person.node.title, tip = s ? tr(`Direktnachricht an ${name}`, `Direct message to ${name}`) : tr(`Direktnachricht: ${name} ist noch nicht per Mind verbunden`, `Direct message: ${name} is not connected via Mind yet`);
    dmB.classList.toggle('none', !s); dmB.querySelector('span')!.textContent = tip; dmB.setAttribute('aria-label', tip + (s?.unread ? tr(` · ${s.unread} ungelesen`, ` · ${s.unread} unread`) : ''));
    dmN.hidden = !s?.unread; dmN.textContent = String(s?.unread ?? '');
  };
  const reachB: Record<Reach, HTMLButtonElement> = { mail: btn(ICON.mail, tr('E-Mail', 'Email'), () => void reach('mail')), whatsapp: btn(ICON.wa, 'WhatsApp', () => void reach('whatsapp')), linkedin: btn(ICON.li, 'LinkedIn', () => void reach('linkedin')) };
  const aboutB = btn(ICON.about, tr('Über diese Person sprechen', 'Talk about this person'), () => { if(target>=0) opts.about(target); });
  aboutB.classList.add('mark-about'); row.insertBefore(aboutB,sep);
  const contactOf = (b: Body): Contact => (b.node as { connectionContact?: Contact }).connectionContact ?? {};
  const paintReach = () => {
    paintDm();
    const c = person ? contactOf(person) : {}, has: Record<Reach, string | undefined> = { mail: c.email ?? c.emails?.[0], whatsapp: c.phone, linkedin: c.linkedin }, name = person?.node.title ?? '';
    (Object.keys(reachB) as Reach[]).forEach((k) => { const b = reachB[k]; b.hidden = !person; b.classList.toggle('none', !has[k]); const word = k === 'mail' ? tr('E-Mail', 'Email') : k === 'whatsapp' ? 'WhatsApp' : 'LinkedIn'; b.querySelector('span')!.textContent = has[k] ? tr(`${word} an ${name}`, `${word} to ${name}`) : tr(`${word}: noch nicht hinterlegt – Klick trägt es ein`, `${word}: not stored yet – a click adds it`); });
    sep.hidden = !person; aboutB.hidden = !person;
    if (person) { aboutB.querySelector('span')!.textContent=tr(`Über ${name} sprechen`, `Talk about ${name}`); aboutB.setAttribute('aria-label',tr(`Über ${name} sprechen`, `Talk about ${name}`)); }
  };
  /** store one detail on the contact: read the state, change this one node, write it back (refused if somebody else wrote in between) */
  async function store(id: string, patch: Contact): Promise<boolean> {
    try {
      const st = await (await fetch('/api/state')).json() as { nodes: { id: string; connectionContact?: Contact }[] }, n = st.nodes.find((x) => x.id === id); if (!n) return false;
      const next: Contact = { ...(n.connectionContact ?? {}), ...patch }; (Object.keys(next) as (keyof Contact)[]).forEach((k) => { if (!next[k]) delete next[k]; });
      n.connectionContact = next;
      const r = await fetch('/api/state', { method: 'PUT', headers: { 'content-type': 'application/json' }, body: JSON.stringify(st) });
      return r.ok;
    } catch { return false; }
  }
  /** one click to the person, as on the map: the owner's own mail, WhatsApp, or the LinkedIn profile. A missing detail is asked for once. */
  async function reach(kind: Reach) {
    const b = person; if (!b) return;
    const c = contactOf(b), name = b.node.title;
    const choices=[...new Set([c.email,...(c.emails??[])].filter((a):a is string=>!!a))];
    let value = kind === 'mail' ? choices[0] : kind === 'whatsapp' ? c.phone : c.linkedin;
    if(kind==='mail'&&choices.length>1){const chosen=prompt(tr('E-Mail-Adresse auswählen (Nummer):','Choose email address (number):')+'\n'+choices.map((a,i)=>(i+1)+'. '+a).join('\n'));if(!chosen)return;value=choices[Number(chosen)-1];if(!value)return;}
    if (!value) {
      let v = prompt(kind === 'mail' ? tr(`E-Mail-Adresse von ${name}:`, `Email address of ${name}:`) : kind === 'whatsapp' ? tr(`Mobilnummer von ${name} (mit Ländervorwahl, z. B. +49 …):`, `Mobile number of ${name} (with country code, e.g. +1 …):`) : tr(`LinkedIn-Profil von ${name} (Adresse):`, `LinkedIn profile of ${name} (address):`), '')?.trim();
      if (!v) return;
      if (kind === 'linkedin' && !/^https?:\/\//.test(v)) v = 'https://' + v;
      const ok = kind === 'mail' ? /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) : kind === 'whatsapp' ? v.replace(/\D/g, '').length >= 6 : /^https:\/\/([a-z]+\.)?linkedin\.com\//.test(v);
      if (!ok) { opts.note(kind === 'mail' ? tr('Das ist keine E-Mail-Adresse.', 'That is not an email address.') : kind === 'whatsapp' ? tr('Das ist keine Telefonnummer.', 'That is not a phone number.') : tr('Das ist keine LinkedIn-Adresse.', 'That is not a LinkedIn address.')); return; }
      const patch: Contact = kind === 'mail' ? { email: v } : kind === 'whatsapp' ? { phone: v } : { linkedin: v };
      if (!(await store(b.id, patch))) { opts.note(tr('Nicht gespeichert – der Stand hat sich gerade geändert. Bitte noch einmal.', 'Not saved – the state has just changed. Please try again.')); return; }
      (b.node as { connectionContact?: Contact }).connectionContact = { ...c, ...patch }; paintReach(); opts.note(tr(`Bei ${name} hinterlegt.`, `Stored for ${name}.`));
      value = v;
    }
    if (kind === 'mail') location.href = 'mailto:' + value;
    else if (kind === 'whatsapp') window.open('https://wa.me/' + value.replace(/[^\d+]/g, '').replace(/^\+/, '').replace(/^00/, ''), '_blank', 'noopener');
    else window.open(value, '_blank', 'noopener');
  }
  paint(); paintReach(); void flyB;

  /** the buttons for this body (one row, reused); a newly marked body starts with the way shown and folded */
  function buttons(b: Body, extra?: HTMLButtonElement|null): HTMLElement {
    if (b.id !== forId) { forId = b.id; way = true; open = false; paint(); }
    row.querySelector('.mark-wormhole')?.remove(); if(extra)row.append(extra); target = b.i; openB.hidden = !b.children.length;
    person = b.kind === 'person' ? b : null; paintReach();
    return box;
  }

  function frame(f: MarkFrame) {
    const b = f.selected >= 0 ? f.u.bodies[f.selected] : null, live = f.on && !!b && (way || open);
    if (live !== shown) { shown = live; cv.style.display = live ? 'block' : 'none'; }
    if (!live || !b) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2), W = Math.round(f.w * dpr), H = Math.round(f.h * dpr);
    if (cv.width !== W || cv.height !== H) { cv.width = W; cv.height = H; }
    g.setTransform(dpr, 0, 0, dpr, 0, 0); g.clearRect(0, 0, f.w, f.h); g.globalCompositeOperation = 'lighter'; g.lineCap = 'round'; g.lineJoin = 'round';
    const at = (i: number): [number, number, number] | null => (f.screen[i * 4 + 2] > 0 ? [f.screen[i * 4], f.screen[i * 4 + 1], f.screen[i * 4 + 3]] : null), t = f.now / 1000;
    if (way) {
      // from the owner in the middle, over every body on the way, out to the marked one
      // … for a bot or a topic that is the tree; for a person it is the people through whom the owner knows them
      const isPerson = b.kind === 'person';
      if (isPerson && !tiesBusy && (!ties || f.now - tiesAt > 120000)) void loadTies(f.u);
      const pw = isPerson ? peopleWay(f.u, b) : null;
      const ids = isPerson ? pw?.ids ?? [] : b.path.map((p) => f.u.byId.get(p.id)).filter((i): i is number => i !== undefined); if (!isPerson && ids[0] !== 0) ids.unshift(0);
      const seenIds = ids.filter((i) => !!at(i)), pts = seenIds.map(at).filter((p): p is [number, number, number] => !!p);
      if (pw && !pw.known && pts.length > 1) {
        // nobody knows how they met: a straight, dashed line, and it says so
        g.setLineDash([7, 9]); g.beginPath(); g.moveTo(pts[0][0], pts[0][1]); g.lineTo(pts[pts.length - 1][0], pts[pts.length - 1][1]); g.lineWidth = 5; g.strokeStyle = `rgba(${WARM},.12)`; g.stroke(); g.lineWidth = 1.8; g.strokeStyle = `rgba(${WARM},.85)`; g.stroke(); g.setLineDash([]);
        const mx = (pts[0][0] + pts[pts.length - 1][0]) / 2, my = (pts[0][1] + pts[pts.length - 1][1]) / 2;
        g.globalCompositeOperation = 'source-over'; g.font = '11px system-ui, sans-serif'; g.textAlign = 'center'; g.lineWidth = 3; g.strokeStyle = 'rgba(6,8,14,.75)'; g.strokeText(tr('Weg unbekannt', 'Way unknown'), mx, my - 7); g.fillStyle = `rgba(${WARM},.9)`; g.fillText(tr('Weg unbekannt', 'Way unknown'), mx, my - 7); g.globalCompositeOperation = 'lighter';
      } else if (pts.length > 1) {
        const line = () => { g.beginPath(); let x=pts[0][0],y=pts[0][1];if(f.blackHole&&seenIds[0]===0){const dx=pts[1][0]-x,dy=pts[1][1]-y,len=Math.hypot(dx,dy);const r=Math.min(len,pts[0][2]*1.07);if(len>0){x+=dx/len*r;y+=dy/len*r;}}g.moveTo(x,y); for (let k = 1; k < pts.length; k++) g.lineTo(pts[k][0], pts[k][1]); };
        g.setLineDash([]); line(); g.lineWidth = 9; g.strokeStyle = `rgba(${WARM},.07)`; g.stroke(); g.lineWidth = 3.5; g.strokeStyle = `rgba(${WARM},.16)`; g.stroke(); g.lineWidth = 1.3; g.strokeStyle = `rgba(${WARM},.7)`; g.stroke();
        g.setLineDash([2, 16]); g.lineDashOffset = -t * 26; g.lineWidth = 2.6; g.strokeStyle = `rgba(255,250,240,.85)`; line(); g.stroke(); g.setLineDash([]);   // small lights run outward along it
        pts.forEach((p, k) => { if (k === pts.length - 1 || (f.blackHole&&seenIds[k]===0)) return; g.beginPath(); g.arc(p[0], p[1], 3, 0, Math.PI * 2); g.fillStyle = `rgba(${WARM},.85)`; g.fill(); });
        if (pw) {   // through whom: the names of the people on the way
          g.globalCompositeOperation = 'source-over'; g.font = '11px system-ui, sans-serif'; g.textAlign = 'left';
          seenIds.forEach((i, k) => { if (k === 0 || k === seenIds.length - 1) return; const p = pts[k], name = f.u.bodies[i].node.title; g.lineWidth = 3; g.strokeStyle = 'rgba(6,8,14,.75)'; g.strokeText(name, p[0] + 8, p[1] - 6); g.fillStyle = `rgba(${WARM},.92)`; g.fillText(name, p[0] + 8, p[1] - 6); });
          g.globalCompositeOperation = 'lighter';
        }
      }
      const p = at(b.i);
      if (p && f.blackHole && b.id==='owner') {
        const r=Math.max(12,p[2]*1.5)+5;
        g.globalCompositeOperation='source-over';g.beginPath();g.arc(p[0],p[1],r,0,Math.PI*2);g.lineWidth=1;g.strokeStyle='rgba(195,215,240,.42)';g.stroke();g.globalCompositeOperation='lighter';
      } else if (p) { const r = Math.max(12, p[2] * 1.5) + 5 + Math.sin(t * 2.2); g.beginPath(); g.arc(p[0], p[1], r, 0, Math.PI * 2); g.lineWidth = 1.4; g.strokeStyle = `rgba(${WARM},.8)`; g.stroke(); g.lineWidth = 6; g.strokeStyle = `rgba(${WARM},.1)`; g.stroke(); }
    }
    if (open) {
      // unfolded: a fine ray to everything that orbits it, the nearest ones by name
      const p = at(b.i);
      if (p) {
        b.children.forEach(c => {
          const q = at(c); if (!q) return;
          g.beginPath(); let x=p[0],y=p[1];if(f.blackHole&&b.id==='owner'){const dx=q[0]-x,dy=q[1]-y,len=Math.hypot(dx,dy);if(len<=p[2]*1.07)return;x+=dx/len*p[2]*1.07;y+=dy/len*p[2]*1.07;}g.moveTo(x,y); g.lineTo(q[0], q[1]); g.lineWidth = 1; g.strokeStyle = `rgba(214,230,255,.38)`; g.stroke();
          g.beginPath(); g.arc(q[0], q[1], 2.6, 0, Math.PI * 2); g.fillStyle = `rgba(226,238,255,.9)`; g.fill();

        });
        g.globalCompositeOperation='source-over';g.lineWidth=.85;g.strokeStyle='rgba(195,215,245,.75)';
        for(const l of f.leaders??[]){g.beginPath();g.moveTo(l.x,l.y);g.lineTo(l.endX,l.endY);g.stroke();}
      }
    }
  }
  return { buttons, frame, get state() { return { way, open, forId }; } };
}
