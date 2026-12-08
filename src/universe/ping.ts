import { musicLocation,isPlaylistPlaying } from './music-location.ts';
import {onSceneGain,DUCK_ATTACK,DUCK_RELEASE,sceneGain} from './audio-ducking.ts';
import { tr } from '../core/i18n.ts';
import { modeName, vt } from './lang.ts';
// Ping: the whole map updates in two passes (server: GET /api/ping) – and the galaxy shows it.
//   'hin'     a wave runs from the centre out to the rim and excites every star it passes. Then the bots answer from
//             the outside in: the level that is running glows, and every bot that is done sends its answer as a spark
//             of light to its chief.
//   'lage'    the picture is with the owner: a calm glow in the centre.
//   'zurück'  a second, warmer wave; now the sparks run from each chief out to its bots.
// Drawn on a 2D layer above the sky (no shader of the sky is touched), so it looks the same in WebGL and WebGPU and
// costs nothing while no ping is on. This file never starts a ping: it only reads. `#ping-demo` in the address plays
// a staged ping over the real bots (buttons "Vox" and "Legatio").
// Names: the function is Vox; its way out is the Census, its way back the Edictum; the contact ping is the Legatio (see WORD).
import * as THREE from 'three';
import type { Universe } from './model.ts';
import { installCensusBriefing } from './census-briefing.ts';
import { EventHorizon } from './event-horizon.ts';
import { Ergosphere } from './ergosphere.ts';
import { installLegatioResults } from './legatio-results.ts';

type Phase = 'hin' | 'lage' | 'zurück' | 'fertig' | 'abgebrochen';
type Mark = 'ok' | 'unverändert' | 'fehler' | 'übersprungen';
type Kind = 'ping' | 'ultra' | 'deep';
interface Ping { id: string; /** which ping (the server may say; default 'ping') */ kind?: Kind; phase: Phase | null; levels: string[][]; level: number; depth: Record<string, number>; running: string[]; done: Record<string, Mark>; /** Legatio: the contacts each legate is working on */ targets?: Record<string, string[]> }
export interface PingFrame {
  blackHole?: boolean;
  /** size of the centre body (body 0) in world units – the black hole's own measure for how near the camera is */ centreSize?: number;
  /** ms */ now: number; dt: number; u: Universe; /** positions xyz per body */ P: Float32Array;
  /** per body: x, y on screen (css px), depth (≤ 0 = behind the camera), radius in px */ screen: Float32Array;
  camera: THREE.PerspectiveCamera; w: number; h: number; /** radius the wave runs out to */ reach: number; /** is this a world with a sky? */ on: boolean;
}

const TAU = Math.PI * 2;
/** the black hole's music: full from this distance (in sizes of the hole) inwards, silent from HORIZON_ZERO outwards */
const HORIZON_FULL = 4, HORIZON_ZERO = 220;   // measured: overview ≈ 350, focused on the hole ≈ 13, closest zoom ≈ 2.4
const TONE = { hin: [176, 214, 255], 'zurück': [255, 216, 168] } as const;        // pale blue out, warm light back
const TALK = [255, 228, 188] as const;                                             // one bot asking another: warm light
const WORK = [198, 232, 208] as const;                                             // a bot at work: pale green
const MARK: Record<Mark, number[] | null> = { ok: [196, 240, 214], 'unverändert': [170, 186, 210], fehler: [226, 132, 118], 'übersprungen': null };
const rgba = (c: readonly number[], a: number) => `rgba(${c[0]},${c[1]},${c[2]},${Math.max(0, Math.min(1, a)).toFixed(3)})`;

type Voice = 'census' | 'edictum' | 'legatio';
/** root (Hz), how heavy, how dull the stroke, how hard it is driven, how far the drone opens, how loud its body and its steel */
const VOICES: Record<Voice, { root: number; weight: number; thud: number; drive: number; open: number; body: number; steel: number }> = {
  census: { root: 46.25, weight: 0.85, thud: 220, drive: 2.6, open: 1400, body: 0.85, steel: 1 },      // F sharp: the middle one
  edictum: { root: 41.2, weight: 1.1, thud: 170, drive: 4.6, open: 2300, body: 1.05, steel: 0.7 },     // E below it: the heaviest
  legatio: { root: 46.25, weight: 0.6, thud: 300, drive: 1.7, open: 1000, body: 0.6, steel: 1.5 },     // F sharp again, light, with more ringing above
};
/** F sharp minor, five notes, two and a half octaves: whatever sounds together from here is in tune */
const BEADS = [369.99, 440, 493.88, 554.37, 659.26, 739.99, 880, 987.77, 1108.73, 1318.51, 1479.98];
/** the ground of the music: F sharp minor with the ninth, D major seven, A with the ninth, E with the ninth – each chord hands two notes on to the next */
const CHORDS = [[185, 277.18, 415.3, 440, 554.37], [146.83, 220, 369.99, 554.37, 659.26], [220, 329.63, 493.88, 554.37, 739.99], [164.81, 246.94, 369.99, 415.3, 493.88]];
// ---------- sound: a deep, dull, metallic boom that draws out for as long as the wave travels ----------
class Sound {
  on = localStorage.getItem('mind-universe-ping-sound') !== 'aus';
  private ctx: AudioContext | null = null; private out: GainNode | null = null; private lastBell = 0; private lastClink = 0;
  /** only after a gesture of the user (browsers refuse sound before that) */
  unlock() {
    if (!this.on) return;
    if (!this.ctx) {
      try { this.ctx = new AudioContext(); } catch { return; }
      const c = this.ctx, out = c.createGain(), comp = c.createDynamicsCompressor(), hall = c.createConvolver(), wet = c.createGain();
      // a very large, dark room: noise that dies away over seconds, the highs first
      const len = Math.floor(c.sampleRate * 6), imp = c.createBuffer(2, len, c.sampleRate);
      for (let ch = 0; ch < 2; ch++) { const d = imp.getChannelData(ch); let lp = 0; for (let i = 0; i < len; i++) { const k = i / len; lp += (Math.random() * 2 - 1 - lp) * (0.5 * Math.pow(1 - k, 2) + 0.03); d[i] = lp * Math.pow(1 - k, 2.6); } }
      hall.buffer = imp; wet.gain.value = 0.55; out.gain.value = 0.8; comp.threshold.value = -16; comp.ratio.value = 5; comp.attack.value = 0.004; comp.release.value = 0.4;
      const voiceDuck = c.createGain();
      voiceDuck.gain.value = sceneGain();
      out.connect(comp); out.connect(hall); hall.connect(wet); wet.connect(comp); comp.connect(voiceDuck); voiceDuck.connect(c.destination);
      // The final scene bus also attenuates reverberation and bot sounds.
      onSceneGain((gain) => {
        const at=c.currentTime, param=voiceDuck.gain;
        if(typeof param.cancelAndHoldAtTime==='function')param.cancelAndHoldAtTime(at);
        else{const current=param.value;param.cancelScheduledValues(at);param.setValueAtTime(current,at);}
        param.setTargetAtTime(gain,at,gain<1?DUCK_ATTACK:DUCK_RELEASE);
      });
      this.out = out;
    }
    void this.ctx.resume();
  }
  toggle() { this.on = !this.on; localStorage.setItem('mind-universe-ping-sound', this.on ? 'an' : 'aus'); if (this.on) this.unlock(); else void this.ctx?.suspend(); }
  private ready() { const c = this.ctx; return c && this.out && this.on && c.state === 'running' ? c : null; }
  private tone(f0: number, f1: number, gain: number, dur: number, pan = 0, type: OscillatorType = 'sine', at = 0, attack = 0.012, destination?:AudioNode) {
    const c = this.ready(); if (!c) return;
    const t = c.currentTime + at, o = c.createOscillator(), g = c.createGain(), p = c.createStereoPanner();
    o.type = type; o.frequency.setValueAtTime(f0, t); if (f1 !== f0) o.frequency.exponentialRampToValueAtTime(f1, t + dur);
    g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(gain, t + attack); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    p.pan.value = Math.max(-1, Math.min(1, pan));
    o.connect(g); g.connect(p); p.connect(destination??this.out!); o.start(t); o.stop(t + dur + 0.05);
  }
  /** the wave leaves the centre: the hit, then a droning body of brass and steel that slowly closes and sinks */
  wave(back: boolean, dur: number, pitch = 1, hits: number[] = [0], voice: Voice = back ? 'edictum' : 'census') {
    const c = this.ready(); if (!c) return;
    // three voices of one family, all in F sharp minor. Census asks: the plain stroke. Edictum commands: lower, struck twice,
    // driven harder, with brass swelling in above it. Legatio longs: a softer stroke, and a call that rises and sighs back.
    const V = VOICES[voice];
    if (voice === 'edictum' && hits.length === 1) hits = [0, 0.42];
    const t = c.currentTime, root = V.root * pitch, long = dur * 0.95;
    this.tone(root * 2.2, root * 0.72, 0.9 * V.weight, long, 0, 'sine', 0, 0.02);                    // the weight below everything
    // the hit itself: a short, dull thud
    const hit = c.createBufferSource(), hb = c.createBuffer(1, Math.floor(c.sampleRate * 0.6), c.sampleRate), hd = hb.getChannelData(0), hf = c.createBiquadFilter(), hg = c.createGain();
    for (let i = 0; i < hd.length; i++) hd[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / hd.length, 3);
    hf.type = 'lowpass'; hf.frequency.value = V.thud; hg.gain.value = 1.1 * V.weight; hb.getChannelData(0); hf.connect(hg); hg.connect(this.out!);
    for (const at of hits) { const h = at ? c.createBufferSource() : hit; h.buffer = hb; h.connect(hf); h.start(t + at); if (at) this.tone(root * 2, root * 0.8, 0.5, 4, 0, 'sine', at, 0.02); }   // a deep ping strikes again with every front
    // the drone: detuned saws an octave and a fifth apart, driven hard, behind a filter that closes over the whole run
    const drive = c.createWaveShaper(), curve = new Float32Array(1024), lp = c.createBiquadFilter(), body = c.createGain(), wob = c.createOscillator(), wobG = c.createGain();
    for (let i = 0; i < 1024; i++) { const x = i / 511.5 - 1; curve[i] = Math.tanh(x * V.drive); }
    drive.curve = curve; lp.type = 'lowpass'; lp.Q.value = 2.2; lp.frequency.setValueAtTime(V.open, t); lp.frequency.exponentialRampToValueAtTime(V.open * 0.28, t + 1.2); lp.frequency.exponentialRampToValueAtTime(110, t + long);
    body.gain.setValueAtTime(0, t); body.gain.linearRampToValueAtTime(0.42 * V.body, t + 0.05); body.gain.setValueAtTime(0.42 * V.body, t + 1.4); body.gain.exponentialRampToValueAtTime(0.0001, t + long);
    wob.frequency.value = 0.9; wobG.gain.value = 0.06; wob.connect(wobG); wobG.connect(body.gain); wob.start(t); wob.stop(t + long);   // it throbs slowly
    for (const [mul, cents, gain] of [[1, -9, 0.5], [1, 8, 0.5], [2, -5, 0.34], [2, 6, 0.34], [3, 3, 0.2], [4, -4, 0.12]] as const) {
      const o = c.createOscillator(), g = c.createGain();
      o.type = 'sawtooth'; o.frequency.setValueAtTime(root * mul * 1.06, t); o.frequency.exponentialRampToValueAtTime(root * mul, t + 0.5); o.frequency.exponentialRampToValueAtTime(root * mul * 0.94, t + long); o.detune.value = cents;
      g.gain.value = gain * 0.5; o.connect(g); g.connect(drive); o.start(t); o.stop(t + long + 0.1);
    }
    drive.connect(lp); lp.connect(body); body.connect(this.out!);
    // steel: partials that do not fit the harmonic row, ringing off above the drone
    for (const [ratio, gain, dur] of [[2.76, 0.07, 6], [5.4, 0.045, 4.5], [8.93, 0.022, 3], [11.34, 0.012, 2.2]]) this.tone(root * 2 * ratio, root * 2 * ratio * 0.985, gain * V.steel, dur, 0, 'sine', 0, 0.006);
    if (voice === 'edictum') {   // brass: the fifth and the octave swell in after the strokes and stand
      for (const [f, g, at] of [[82.41, 0.16, 0.5], [123.47, 0.12, 0.7], [164.81, 0.08, 0.9]]) { this.tone(f, f * 0.995, g, long * 0.7, -0.2, 'sawtooth', at, 0.9); this.tone(f * 1.004, f, g * 0.8, long * 0.7, 0.2, 'sawtooth', at, 1.1); }
    }
    if (voice === 'legatio') {   // the call: it rises a fourth, hangs on the note above and sighs back – twice, the second time from further away
      for (const [at, g, pan] of [[1.1, 0.075, -0.25], [5.2, 0.04, 0.35]]) {
        this.tone(277.18, 369.99, g, 3.4, pan, 'triangle', at, 1.1); this.tone(415.3, 369.99, g * 0.8, 3.6, pan, 'sine', at + 2.6, 0.9);
        this.tone(554.37, 554.37, g * 0.3, 5, -pan, 'sine', at + 0.8, 1.6);
      }
    }
  }
  // ---------- the quiet music of the place, and the beads of the bots at work ----------
  private horizon: EventHorizon | Ergosphere | null = null; private horizonNear = 0; private horizonBus:GainNode|null=null;
  /** the black hole's own music (event-horizon.ts): near = 0 far away … 1 at the horizon */
  blackHole(near: number) {
    this.horizonNear = near;
    const c = this.ready();
    if (!c) { this.horizon?.update(0, false); return; }
    if(!this.horizon&&near>0.005){
      this.horizonBus=c.createGain();this.horizonBus.gain.value=0;this.horizonBus.connect(this.out!);
      this.horizon=localStorage.getItem('mind-horizon-song')==='1'?new EventHorizon(c,this.horizonBus):new Ergosphere(c,this.horizonBus);
    }
    this.horizonBus?.gain.setTargetAtTime(near>0.005?1:0,c.currentTime,0.10);
    this.horizon?.update(near,near>0.005);
  }
  get musicState(){return {ambient:this.mus?.gain.value??0,horizon:this.horizonBus?.gain.value??0,near:this.horizonNear,context:this.ctx?.state??'none'};}
  private mus: GainNode | null = null; private nextNote = 0; private nextChord = 0; private step = 0; private walk = 4; private lastBead = 0;
  /** one voice of a chord: two soft oscillators a hair apart, swelling in over seconds and leaving as slowly */
  private pad(f: number, gain: number, at: number, pan: number) {
    const c = this.ready(); if (!c || !this.mus) return;
    const t = c.currentTime + at, g = c.createGain(), p = c.createStereoPanner(); p.pan.value = pan;
    g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(gain, t + 5.5); g.gain.linearRampToValueAtTime(gain * 0.7, t + 12); g.gain.linearRampToValueAtTime(0, t + 21);
    for (const [k, type, a] of [[0.9985, 'sine', 1], [1.0015, 'sine', 1], [2.001, 'triangle', 0.12]] as const) { const o = c.createOscillator(), og = c.createGain(); o.type = type; o.frequency.value = f * k; og.gain.value = a; o.connect(og); og.connect(g); o.start(t); o.stop(t + 21.2); }
    g.connect(p); p.connect(this.mus);
  }
  /** every picture: light, wide harmonies that change slowly and overlap – no standing tone, nothing low – and now and then a single bead wandering through the scale */
  music(now: number, on: boolean) {
    const c = this.ready(); if (!c) return;
    if (!this.mus) { const g = c.createGain(), lp = c.createBiquadFilter(); g.gain.value = 0; lp.type = 'lowpass'; lp.frequency.value = 1700; g.connect(lp); lp.connect(this.out!); this.mus = g; this.nextChord = now + 1500; }
    this.mus.gain.setTargetAtTime(on ? 1 : 0, c.currentTime, 1.5);   // near the black hole its own music takes over
    if (!on) return;
    if (now >= this.nextChord) {
      this.nextChord = now + 13000 + Math.random() * 3000;
      CHORDS[this.step++ % CHORDS.length].forEach((f, i) => this.pad(f, (i ? 0.011 : 0.006) / (1 + i * 0.18), i * 0.8, [0, -0.5, 0.5, -0.2, 0.3][i] ?? 0));   // the lowest note the quietest
    }
    if (now < this.nextNote) return;
    this.nextNote = now + 4500 + Math.random() * 7500;
    this.walk = Math.max(0, Math.min(BEADS.length - 1, this.walk + (Math.random() < 0.5 ? -1 : 1) * (1 + Math.floor(Math.random() * 2))));
    const f = BEADS[this.walk], pan = (Math.random() - 0.5) * 0.9;
    this.tone(f, f, 0.011, 5, pan, 'sine', 0, 0.06,this.mus); if (Math.random() < 0.4) this.tone(f * 0.6674, f * 0.6674, 0.008, 5, -pan, 'sine', 0.7, 0.08,this.mus);   // sometimes the fifth below answers
  }
  /** a bot is thinking: one glass bead from its own few notes. Two bots talking: the bead and its answer a fifth above.
   *  crowd = how many are at work: the more, the denser it gets – and each bead a little quieter, so it never gets loud */
  bead(seed: number, pan: number, now: number, talk: boolean, crowd: number) {
    if (now - this.lastBead < 130) return; this.lastBead = now;
    const own = Math.floor(seed * 97) % BEADS.length, f = BEADS[(own + [0, 2, 4][Math.floor(Math.random() * 3)]) % BEADS.length], g = 0.03 / (1 + crowd * 0.07);
    this.tone(f, f, g, 1.6, pan, 'sine', 0, 0.002); this.tone(f * 2.76, f * 2.76, g * 0.2, 0.5, pan, 'sine', 0, 0.002);
    if (talk) { this.tone(f * 1.5, f * 1.5, g * 0.8, 1.4, -pan, 'sine', 0.24, 0.002); this.tone(f * 1.5 * 2.76, f * 1.5 * 2.76, g * 0.16, 0.45, -pan, 'sine', 0.24, 0.002); }
  }
  /** a star hums as the wave passes: a low, soft knock of metal, hardly more than a shimmer in the hall */
  bell(seed: number, pan: number, now: number) {
    if (now - this.lastBell < 160) return; this.lastBell = now;
    const scale = [92.5, 110, 138.6, 164.8, 185, 207.65];
    const f = scale[Math.floor(seed * 97) % scale.length]; this.tone(f, f * 0.98, 0.05, 2.2, pan, 'sine', 0, 0.03); this.tone(f * 2.76, f * 2.76, 0.012, 1.2, pan);
  }
  /** a contact far out answers (ultra ping): one high splinter of glass – hundreds of them are the great clinking */
  clink(seed: number, pan: number, now: number) {
    if (now - this.lastClink < 18) return; this.lastClink = now;
    const scale = [1568, 1760, 2093, 2349, 2637, 3136, 3520, 4186], f = scale[Math.floor(seed * 211) % scale.length] * (1 + (seed * 13 % 1 - 0.5) * 0.02);
    this.tone(f, f, 0.03, 0.9, pan, 'sine', 0, 0.003); this.tone(f * 2.4, f * 2.4, 0.008, 0.35, pan, 'sine', 0, 0.002);
  }
  /** a bot answers: a dull stroke of metal from far off, deeper the nearer it sits to the centre */
  answer(depth: number, pan: number, back: boolean) { const f = (back ? 92.5 : 123.5) * Math.pow(1.122, Math.min(6, depth) * 2); this.tone(f, f * 0.97, 0.11, 1.8, pan, 'triangle', 0, 0.02); this.tone(f * 2.76, f * 2.74, 0.022, 1.1, pan); }
  chord(notes: number[]) { notes.forEach((f, i) => this.tone(f, f, 0.1, 6, 0, 'triangle', i * 0.18, 0.4)); }
}

// ---------- the lens: the wave is seen by what it moves ----------
// A wave has no colour of its own. This layer takes the finished picture of the sky and shows it again, shifted: every
// point of the galactic plane is pushed outwards ahead of the front and drawn back behind it, so gas, stars and planets
// visibly give way, crowd together at the front (a little brighter there) and swing back in the ripples that follow.
const LENS_FRAG = `#version 300 es
precision highp float;
uniform sampler2D uSky; uniform vec3 uCam, uRight, uUp, uFwd; uniform float uTan, uAspect, uTime, uMax; uniform mat4 uView; uniform vec4 uFront[4]; uniform vec3 uTone;
in vec2 vUv; out vec4 o;
vec2 toScreen(vec3 w) { vec4 v = uView * vec4(w, 1.0); return vec2(v.x / (-v.z * uTan * uAspect), v.y / (-v.z * uTan)) * 0.5 + 0.5; }
void main() {
  vec2 ndc = vUv * 2.0 - 1.0;
  vec3 rd = normalize(uFwd + uRight * ndc.x * uTan * uAspect + uUp * ndc.y * uTan);
  float tt = abs(rd.y) > 1e-5 ? -uCam.y / rd.y : -1.0;
  if (tt <= 0.0) { o = vec4(0.0); return; }
  vec3 p = uCam + rd * tt; float rho = length(p.xz), ang = atan(p.z, p.x); vec2 dir = p.xz / max(rho, 1e-4);
  float disp = 0.0, press = 0.0, seen = 0.0;
  for (int i = 0; i < 4; i++) {
    vec4 F = uFront[i]; if (F.y <= 0.0) continue;
    float wob = 1.0 + 0.011 * sin(ang * 7.0 + uTime * 0.9 + float(i)) + 0.007 * sin(ang * 13.0 - uTime * 1.4) + 0.004 * sin(ang * 31.0 + uTime * 2.2);
    float x = (rho - F.x * wob) / F.z, e = exp(-x * x), tail = x < 0.0 ? exp(x * 0.2) * 0.3 : 0.0;
    disp += F.y * (x * e * 1.6 + tail * sin(x * 1.7));
    press += F.y / F.z * ((1.0 - 2.0 * x * x) * e * 1.6 + tail * 1.7 * cos(x * 1.7));
    seen += abs(x) * e * 1.6 + e + tail;
  }
  float mask = smoothstep(0.015, 0.12, seen) * (1.0 - smoothstep(uMax, uMax * 1.4, rho)) * smoothstep(0.0, 0.06, abs(rd.y));
  if (mask <= 0.001) { o = vec4(0.0); return; }
  vec3 w = vec3(p.x, 0.0, p.z);
  // the colours part a little where the push is strongest, like light through moving glass
  vec3 col = vec3(texture(uSky, toScreen(w - vec3(dir.x, 0.0, dir.y) * disp * 1.07)).r, texture(uSky, toScreen(w - vec3(dir.x, 0.0, dir.y) * disp)).g, texture(uSky, toScreen(w - vec3(dir.x, 0.0, dir.y) * disp * 0.93)).b);
  float k = clamp(press, -0.7, 1.6);
  col *= 1.0 + k * 0.42; col += uTone * max(k, 0.0) * max(k, 0.0) * 0.05;
  o = vec4(col * mask, mask);
}`;
function makeLens(sky: HTMLCanvasElement) {
  const c = document.createElement('canvas'), gl = c.getContext('webgl2', { alpha: true, premultipliedAlpha: true, antialias: false });
  if (!gl) return null;
  c.style.cssText = 'position:fixed;inset:0;width:100%;height:100%;pointer-events:none;display:none';
  const sh = (type: number, src: string) => { const s = gl.createShader(type)!; gl.shaderSource(s, src); gl.compileShader(s); if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s) ?? 'shader'); return s; };
  const prog = gl.createProgram()!;
  try {
    gl.attachShader(prog, sh(gl.VERTEX_SHADER, '#version 300 es\nin vec2 aP; out vec2 vUv; void main() { vUv = aP * 0.5 + 0.5; gl_Position = vec4(aP, 0.0, 1.0); }'));
    gl.attachShader(prog, sh(gl.FRAGMENT_SHADER, LENS_FRAG)); gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(prog) ?? 'link');
  } catch (e) { console.warn('Ping-Linse:', e); return null; }
  gl.useProgram(prog);
  const buf = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, buf); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  const loc = gl.getAttribLocation(prog, 'aP'); gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
  const tex = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, tex);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true);
  const U = (n: string) => gl.getUniformLocation(prog, n);
  const u = { cam: U('uCam'), right: U('uRight'), up: U('uUp'), fwd: U('uFwd'), tan: U('uTan'), aspect: U('uAspect'), time: U('uTime'), max: U('uMax'), view: U('uView'), front: U('uFront'), tone: U('uTone') };
  let on = false, broken = false;
  return {
    canvas: c,
    get ok() { return !broken; },
    /** fronts: radius, push (world units), width, – ; four of them, unused ones with push 0 */
    draw(camera: THREE.PerspectiveCamera, fronts: Float32Array, max: number, time: number, tone: readonly number[]) {
      if (broken) return;
      try {
        if (c.width !== sky.width || c.height !== sky.height) { c.width = sky.width; c.height = sky.height; }
        gl.viewport(0, 0, c.width, c.height);
        gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, sky);
        const m = camera.matrixWorld.elements;
        gl.uniform3f(u.cam, camera.position.x, camera.position.y, camera.position.z); gl.uniform3f(u.right, m[0], m[1], m[2]); gl.uniform3f(u.up, m[4], m[5], m[6]); gl.uniform3f(u.fwd, -m[8], -m[9], -m[10]);
        gl.uniform1f(u.tan, Math.tan((camera.fov * Math.PI) / 360)); gl.uniform1f(u.aspect, camera.aspect); gl.uniform1f(u.time, time); gl.uniform1f(u.max, max);
        gl.uniformMatrix4fv(u.view, false, camera.matrixWorldInverse.elements); gl.uniform4fv(u.front, fronts); gl.uniform3f(u.tone, tone[0] / 255, tone[1] / 255, tone[2] / 255);
        gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT); gl.drawArrays(gl.TRIANGLES, 0, 3);
        if (!on) { on = true; c.style.display = 'block'; }
      } catch (e) { broken = true; console.warn('Ping-Linse:', e); this.hide(); }
    },
    hide() { if (on) { on = false; c.style.display = 'none'; } },
  };
}

// ---------- what is drawn ----------
/** amp = strength of this front (a deep ping sends several, each weaker), reach = how far it runs (× PingFrame.reach) */
interface Wave { t0: number; dur: number; back: boolean; amp: number; reach: number; /** every contact star it passes rings (Legatio) */ rings?: boolean }
interface Spark { t0: number; dur: number; from: number; to: number; col: readonly number[]; thin?: boolean }
/** a new contact found by a Legatio: a star that comes into being beside the one it was found through */
interface Born { t0: number; body: number; off: [number, number, number]; rang?: boolean }
interface Burst { t0: number; body: number; col: readonly number[]; rang?: boolean; small?: boolean }
/** What goes out, by its name. The function is called Vox (the voice): first the CENSUS – every bot reports where it
 *  stands –, then, once the owner has decided, the EDICTUM – the decisions go out. LEGATIO is the embassy: bots that
 *  look after the contacts and win new ones. MANDATUM (bots send their own bots to work) is prepared, not offered yet. */
const WORD = (kind: Kind, back: boolean): [string, string] => back ? [modeName('edictum'), tr('Chefs entscheiden und Bots arbeiten', 'Chiefs decide and bots work')]
  : kind === 'ultra' ? [modeName('legatio'), tr('Bots recherchieren und finden Kontakte', 'Bots research and find contacts')] : kind === 'deep' ? [tr('Mandatum', 'Mandate'), tr('jeder Bot schickt seine Bots an die Arbeit', 'every bot sends its bots to work')] : [modeName('census'), tr('Bots prüfen Fortschritt und nächste Schritte', 'Bots check progress and next steps')];
/** the shown name of a kind (internal kinds and ids stay as they are) */
const kindName = (k: Kind) => vt(KINDS[k].name, ({ ping: 'Vox', ultra: 'Find', deep: 'Mandate' } as Record<Kind, string>)[k]);
/** how each kind of ping travels: seconds to the rim, the fronts it sends (delay in s, strength), how far */
const KINDS: Record<Kind, { name: string; dur: number; fronts: [number, number][]; reach: number; /** not offered as a button yet */ later?: boolean }> = {
  ping: { name: 'Vox', dur: 13, fronts: [[0, 1.2]], reach: 1 },   // one front: Census and Edictum are one call each
  ultra: { name: 'Legatio', dur: 12, fronts: [[0, 1.15]], reach: 1.25 },
  deep: { name: 'Mandatum', dur: 16, fronts: [[0, 1.25], [2.6, 0.8], [5.2, 0.55]], reach: 1, later: true },
};

export function installPing() {
  const sky = document.getElementById('sky') as HTMLCanvasElement, cv = document.createElement('canvas'), g = cv.getContext('2d')!;
  cv.style.cssText = 'position:fixed;inset:0;width:100%;height:100%;pointer-events:none;display:none';
  const lens = makeLens(sky);
  sky.after(cv); if (lens) sky.after(lens.canvas);
  // ---------- the controls: one round Vox button, its choices in an arc below it, the sound as a small sign ----------
  const css = document.createElement('style');
  css.textContent = `
.vox-ui[hidden] { display:none; }
.vox-ui button { font:inherit; color:var(--text); background:var(--panel); border:1px solid color-mix(in srgb,var(--accent) 35%,transparent); backdrop-filter:blur(12px); -webkit-backdrop-filter:blur(12px); cursor:pointer; padding:0; }
.vox-btn { position:fixed; left:50%; top:10px; transform:translateX(-50%); width:46px; height:46px; border-radius:50%; display:grid; place-items:center; font-size:11px !important; font-weight:600 !important; letter-spacing:.14em; text-indent:.14em; transition:border-color .18s, background .18s; }
.vox-btn:hover, .vox-btn.on { border-color:var(--accent); }
.vox-ui .vox-btn.play { border-style:dashed; }
.vox-ui .vox-btn.real { border:1.5px solid #e2b27a; box-shadow:0 0 14px rgba(226,178,122,.35); }
.vox-ui .vox-mode { position:fixed; left:calc(50% + 32px); top:20px; height:26px; padding:0 11px 0 9px; border-radius:13px; display:flex; align-items:center; gap:7px; font-size:11px !important; letter-spacing:.06em; white-space:nowrap; border-style:dashed; opacity:.85; transition:border-color .18s, background .18s, opacity .18s; }
.vox-mode:hover { opacity:1; }
/* the row beside Vox: to the left what the owner does (Audienz, room for more), to the right the showings */
.vox-side { position:fixed; top:20px; display:flex; gap:8px; align-items:center; }
.vox-side.r { left:calc(50% + 32px); } .vox-side.l { right:calc(50% + 32px); flex-direction:row-reverse; }
.vox-ui .vox-side .vox-mode { position:static; }
.vox-ui .vox-pill { height:26px; padding:0 12px; border-radius:13px; font-size:11px !important; letter-spacing:.08em; white-space:nowrap; transition:border-color .18s, background .18s, opacity .18s; }
.vox-ui .vox-pill[hidden] { display:none; }
.vox-ui .vox-pill:hover { border-color:var(--accent); }
.vox-ui .vox-pill.show { border-style:dashed; opacity:.85; } .vox-ui .vox-pill.show:hover { opacity:1; }
.vox-ui .vox-pill.on { border-color:var(--accent); background:color-mix(in srgb,var(--accent) 30%,var(--panel)); opacity:1; }
.vox-mode i { width:7px; height:7px; border-radius:50%; border:1px solid currentColor; opacity:.7; }
.vox-ui .vox-mode.real { border:1.5px solid #e2b27a; color:#f3d6ae; background:color-mix(in srgb,#e2b27a 16%,var(--panel)); opacity:1; }
.vox-mode.real i { background:#e2b27a; border-color:#e2b27a; opacity:1; }
.vox-ui .vox-menu.real .vox-opt:not(:disabled) { border-color:color-mix(in srgb,#e2b27a 70%,transparent); }
.vox-ui .vox-menu .vox-opt.arm { border:1.5px solid #e2b27a; background:color-mix(in srgb,#e2b27a 34%,var(--panel)); z-index:2; }
.vox-opt.arm .vox-tip { opacity:1; transform:translateX(-50%) scaleX(1); border-color:#e2b27a; color:#f3d6ae; }
.vox-btn.on { background:color-mix(in srgb,var(--accent) 30%,var(--panel)); }
.vox-menu { position:fixed; left:50%; top:33px; width:0; height:0; }
.vox-opt { position:absolute; left:-31px; top:-31px; width:62px; height:62px; border-radius:50%; display:grid; place-items:center; font-size:10.5px !important; letter-spacing:.04em; opacity:0; transform:translate(0,0) scale(.4); pointer-events:none; transition:transform .24s cubic-bezier(.2,.9,.3,1.25) var(--d,0s), opacity .18s var(--d,0s), border-color .18s; }
.vox-menu.open .vox-opt { opacity:1; transform:translate(var(--x),var(--y)) scale(1); pointer-events:auto; }
.vox-menu.open .vox-opt:disabled { opacity:.4; cursor:default; }
.vox-opt:not(:disabled):hover { border-color:var(--accent); }
.vox-tip { position:absolute; left:50%; top:calc(100% + 8px); transform:translateX(-50%) scaleX(.85); opacity:0; pointer-events:none; width:max-content; max-width:min(240px,70vw); white-space:normal; text-align:center; padding:8px 13px; border-radius:16px; background:var(--panel); border:1px solid var(--accent); font-size:12.5px; letter-spacing:0; transition:opacity .18s, transform .18s; }
.vox-opt:hover .vox-tip, .vox-opt:focus-visible .vox-tip { opacity:1; transform:translateX(-50%) scaleX(1); }
.vox-line { position:fixed; left:50%; top:64px; transform:translateX(-50%); padding:5px 13px; font-size:12.5px; color:var(--text); background:var(--panel); border:1px solid color-mix(in srgb,var(--accent) 25%,transparent); border-radius:999px; backdrop-filter:blur(10px); -webkit-backdrop-filter:blur(10px); white-space:nowrap; pointer-events:none; transition:opacity .18s; }
.vox-sound { position:fixed; top:12px; right:14px; width:32px; height:32px; border-radius:50%; display:grid; place-items:center; opacity:.8; transition:right .2s, opacity .18s, border-color .18s; }
.vox-sound:hover { opacity:1; border-color:var(--accent); }
.vox-sound svg { width:17px; height:17px; }
@media(prefers-reduced-motion:reduce) { .vox-opt, .vox-tip { transition:none; } }`;
  document.head.append(css);
  const ui = document.createElement('div'), voxBtn = document.createElement('button'), menu = document.createElement('div'), text = document.createElement('div'), soundBtn = document.createElement('button');
  ui.className = 'vox-ui'; ui.hidden = true; voxBtn.className = 'vox-btn play'; voxBtn.type = 'button'; voxBtn.textContent = 'VOX'; voxBtn.title = vt('Vox – die Stimme: Census, Edictum oder Legatio aussenden', 'Vox – the voice: send out Think, Act or Find');
  menu.className = 'vox-menu'; text.className = 'vox-line'; text.style.display = 'none'; soundBtn.className = 'vox-sound'; soundBtn.type = 'button';
  type Choice = 'census' | 'edictum' | 'legatio';
  const opts = {} as Record<Choice, { b: HTMLButtonElement; tip: HTMLSpanElement }>;
  ([['census', -80, 50], ['edictum', 0, 88], ['legatio', 80, 50]] as const).forEach(([k, x, y], n) => {
    const b = document.createElement('button'), tip = document.createElement('span');
    b.type = 'button'; b.className = 'vox-opt'; b.textContent = modeName(k); b.style.setProperty('--x', x + 'px'); b.style.setProperty('--y', y + 'px'); b.style.setProperty('--d', n * 0.04 + 's');
    tip.className = 'vox-tip'; b.append(tip); b.onclick = () => void choose(k); menu.append(b); opts[k] = { b, tip };
  });
  const sideL = document.createElement('div'), sideR = document.createElement('div'); sideL.className = 'vox-side l'; sideR.className = 'vox-side r';
  ui.append(voxBtn, menu, text, soundBtn, sideL, sideR); document.body.append(ui);
  const briefing = installCensusBriefing(ui);
  const legatioResults = installLegatioResults(ui);

  const sound = new Sound();
  const SPEAKER = '<path d="M4 9.5h3l4-3.5v12l-4-3.5H4z"/>';
  const soundLabel = () => {
    soundBtn.innerHTML = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${SPEAKER}${sound.on ? '<path d="M15 9.5a3.5 3.5 0 0 1 0 5M17.6 7a7 7 0 0 1 0 10"/>' : '<path d="M4 4l16 16"/>'}</svg>`;
    soundBtn.title = sound.on ? tr('Ton ist an – ausschalten', 'Sound is on – turn off') : tr('Ton ist aus – einschalten', 'Sound is off – turn on'); soundBtn.setAttribute('aria-label', soundBtn.title);
  };
  soundBtn.onclick = () => { sound.toggle(); soundLabel(); }; soundLabel(); sound.unlock();
  document.addEventListener("visibilitychange", () => { if (!document.hidden) sound.unlock(); });
  window.addEventListener("focus", () => sound.unlock());
  const readerBtn = document.createElement('button'), usageBtn = document.createElement('button'), usagePanel = document.createElement('div');
  readerBtn.type = usageBtn.type = 'button'; readerBtn.className = usageBtn.className = 'vox-sound';
  usagePanel.hidden = true; usagePanel.style.cssText = 'position:fixed;top:52px;max-width:min(420px,85vw);max-height:65vh;overflow:auto;padding:14px;border:1px solid var(--accent);border-radius:12px;background:var(--panel);color:var(--text);font-size:12px;white-space:pre-wrap;z-index:30';
  ui.append(readerBtn,usageBtn,usagePanel);
  const icon = (path:string) => '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+path+'</svg>';
  let readerMode: 'day'|'night'|null = null;
  const modeLabel = () => {
    readerBtn.innerHTML = icon(readerMode==='night'?'<path d="M20 15A8 8 0 0 1 9 4a8 8 0 1 0 11 11Z"/>':'<circle cx="12" cy="12" r="4"/><path d="M12 2v3m0 14v3M2 12h3m14 0h3M5 5l2 2m10 10 2 2M5 19l2-2M17 7l2-2"/>');
    readerBtn.title=readerMode===null?vt('Legatio-Lesemodus nicht verfügbar','Find reading mode not available'):readerMode==='day'?vt('Legatio: Haiku API – auf Qwen wechseln','Find: Haiku API – switch to Qwen'):vt('Legatio: Qwen – auf Haiku API wechseln','Find: Qwen – switch to Haiku API');
readerBtn.setAttribute('aria-label',readerBtn.title); readerBtn.disabled=readerMode===null;
  };
  const updateMode = async () => { try {const r=await fetch('/api/legatio/reader-mode'); if(!r.ok) throw Error(); const j=await r.json(); readerMode=j.mode==='night'?'night':'day';}catch{readerMode=null;} modeLabel(); };
  modeLabel(); void updateMode();
  readerBtn.onclick=async()=>{if(!readerMode)return; readerBtn.disabled=true; try{const r=await fetch('/api/legatio/reader-mode',{method:'PUT',headers:{'Content-Type':'application/json'},body:JSON.stringify({mode:readerMode==='day'?'night':'day'})});if(!r.ok)throw Error(); await updateMode();}catch{readerBtn.title=tr('Umschaltung fehlgeschlagen','Switching failed');readerBtn.disabled=false;}};
  usageBtn.innerHTML=icon('<path d="M4 19h16M6 15v-4m6 4V5m6 10V9"/>'); usageBtn.title=tr('KI-Verbrauch der letzten 24 Stunden','AI usage of the last 24 hours');usageBtn.setAttribute('aria-label',usageBtn.title);
  usageBtn.onclick=async()=>{usagePanel.hidden=!usagePanel.hidden;if(usagePanel.hidden)return;usagePanel.textContent=tr('Lade Verbrauch …','Loading usage …');
    type R={low:number;high:number}; type G={key:string;records:number;runs:number;tok:{in:number;out:number;cacheRead:number;cw5m:number;cw1h:number;cwUnknown:number};aboValue:R;apiCost:R;unpriced:number;incomplete:number;legacy:number;inferred:number};
    const usd=(r:R)=>Math.abs(r.high-r.low)<0.005?'$'+r.low.toFixed(2):'$'+r.low.toFixed(2)+'–'+r.high.toFixed(2);
    const k=(n:number)=>Math.round(n/1000).toLocaleString(tr('de-DE','en-US'))+'k';
    const tin=(g:G)=>g.tok.in+g.tok.cacheRead+g.tok.cw5m+g.tok.cw1h+g.tok.cwUnknown;
    try{const r=await fetch('/api/usage/24h');if(!r.ok)throw Error();const d=await r.json() as {byModel:{abo:G;api:G;unknown:G;total:G;groups:G[];cliUsdCumulativeIgnored:number};byBot:G[];byRound:G[]};
      const m=d.byModel; const yday=new Date(Date.now()-86400000).toISOString().slice(0,10);
      let rec:{status:string;billed:number|null;computed:R;note:string}|null=null; try{const q=await fetch('/api/usage/reconcile?day='+yday); if(q.ok) rec=await q.json();}catch{}
      const lines=[tr('KI-Verbrauch · letzte 24 Stunden','AI usage · last 24 hours'),'',
        tr('Abo (nicht extra bezahlt): ','Subscription (not paid extra): ')+k(tin(m.abo))+tr(' Token rein, ',' tokens in, ')+k(m.abo.tok.out)+tr(' raus',' out'),
        tr('  API-Gegenwert: ','  API equivalent: ')+usd(m.abo.aboValue)+tr(' (theoretisch)',' (theoretical)'),
        tr('API-Schlüssel (wird abgerechnet): ','API key (billed): ')+k(tin(m.api))+tr(' rein, ',' in, ')+k(m.api.tok.out)+tr(' raus',' out'),
        tr('  Listenpreis: ','  List price: ')+usd(m.api.apiCost),
        tr('Abgerechnet laut Anthropic (','Billed according to Anthropic (')+yday+' UTC): '+(rec&&rec.billed!==null?'$'+rec.billed.toFixed(2)+' → '+rec.status:tr('nicht abgeglichen','not reconciled')+(rec?' – '+rec.note:'')),
        ...(m.total.unpriced||m.total.incomplete?[tr('Unbekannt (nicht 0): ','Unknown (not 0): ')+m.total.unpriced+tr(' ohne Preis, ',' without price, ')+m.total.incomplete+tr(' ohne vollständige Daten',' without complete data')]:[]),
        ...(m.total.legacy?[m.total.legacy+tr(' Alteinträge: Cache-Laufzeit unbekannt → Spanne',' old entries: cache lifetime unknown → range')]:[]),
        ...(m.cliUsdCumulativeIgnored?[tr('Ignoriert: CLI-Kostenangabe $','Ignored: CLI cost figure $')+m.cliUsdCumulativeIgnored.toFixed(2)+tr(' (je Sitzung kumuliert)',' (cumulative per session)')]:[]),
        '',tr('Nach Runde:','By round:'),...d.byRound.map(g=>'  '+g.key+' · '+g.runs+tr(' Läufe · Abo ',' runs · subscription ')+usd(g.aboValue)+' · API '+usd(g.apiCost)),
        '',tr('Nach Bot (Top 10):','By bot (top 10):'),...d.byBot.slice(0,10).map(g=>'  '+g.key+' · '+g.runs+tr(' Läufe · Abo ',' runs · subscription ')+usd(g.aboValue)+' · API '+usd(g.apiCost)+(g.unpriced?' · '+g.unpriced+tr(' ohne Preis',' without price'):'')),
        '',tr('Nach Modell und Weg:','By model and route:'),...m.groups.map(g=>'  '+g.key+' · '+g.runs+tr(' Läufe · ',' runs · ')+k(tin(g)+g.tok.out)+tr(' Token · ',' tokens · ')+(g.key.startsWith('abo')?tr('Gegenwert ','Equivalent ')+usd(g.aboValue):g.key.startsWith('api')?tr('Kosten ','Cost ')+usd(g.apiCost):tr('Preis unbekannt','Price unknown')))];
      usagePanel.textContent=lines.join('\n');}catch{usagePanel.textContent=tr('Verbrauch nicht verfügbar.','Usage not available.');}};

  const unlock = () => sound.unlock();
  window.addEventListener('pointerdown', unlock); window.addEventListener('keydown', unlock);

  // a soft dot of light, drawn once and stamped wherever something glows
  const dot = document.createElement('canvas'); dot.width = dot.height = 64;
  { const d = dot.getContext('2d')!, gr = d.createRadialGradient(32, 32, 0, 32, 32, 32); gr.addColorStop(0, 'rgba(255,255,255,1)'); gr.addColorStop(0.18, 'rgba(255,255,255,0.55)'); gr.addColorStop(0.5, 'rgba(255,255,255,0.12)'); gr.addColorStop(1, 'rgba(255,255,255,0)'); d.fillStyle = gr; d.fillRect(0, 0, 64, 64); }
  const tinted = new Map<string, HTMLCanvasElement>();
  const glowOf = (c: readonly number[]) => { const k = c.join(); let t = tinted.get(k); if (!t) { t = document.createElement('canvas'); t.width = t.height = 64; const d = t.getContext('2d')!; d.drawImage(dot, 0, 0); d.globalCompositeOperation = 'source-in'; d.fillStyle = rgba(c, 1); d.fillRect(0, 0, 64, 64); tinted.set(k, t); } return t; };
  const glow = (x: number, y: number, r: number, c: readonly number[], a: number) => { if (a <= 0.01 || r <= 0) return; g.globalAlpha = Math.min(1, a); g.drawImage(glowOf(c), x - r, y - r, r * 2, r * 2); };

  // ---------- state ----------
  let demo = true, held = false, legatioOk = false;   // demo: the VOX button plays a course instead of starting bots (the safe side, so it is how the page opens). held: a played course has the picture
  let ping: Ping | null = null, seenKey = '', firstPoll = true, endAt = 0;
  let known = new Set<string>(), wasRunning = new Set<string>();
  let waves: Wave[] = []; const sparks: Spark[] = [], bursts: Burst[] = [], born: Born[] = [], heard = new Set<number>();
  let last: PingFrame | null = null, stage: { t0: number; timer: number } | null = null;
  let title: { word: string; t0: number } | null = null;
  const fronts = new Float32Array(16); let lensOn = false, lensMax = 1, lensTone: readonly number[] = TONE.hin;

  const chiefOf = (u: Universe, i: number) => { const b = u.bodies[i]; for (let k = b.path.length - 2; k >= 0; k--) { const j = u.byId.get(b.path[k].id); if (j !== undefined && (u.bodies[j].node.isBot || j === 0)) return j; } return 0; };
  const panOf = (i: number) => (last ? (last.screen[i * 4] / Math.max(1, last.w)) * 2 - 1 : 0) * 0.8;
  const kindOf = (p: Ping | null): Kind => (p?.kind && KINDS[p.kind] ? p.kind : 'ping');

  /** take a new status: what changed since the last one becomes light and sound */
  function take(p: Ping | null, now: number) {
    const key = p?.phase ? p.id + ':' + p.phase : '', fresh = key !== seenKey, u = last?.u, kind = kindOf(p), K = KINDS[kind];
    if (fresh) {
      const quiet = firstPoll && !held;                 // the page opens in the middle of a ping: show it, without the opening wave
      seenKey = key; known = new Set(quiet && p ? Object.keys(p.done) : []); wasRunning = new Set(quiet && p ? p.running : []);
      if (p && !quiet && (p.phase === 'hin' || p.phase === 'zurück')) {
        const back = p.phase === 'zurück';
        waves = K.fronts.map(([delay, amp], n) => ({ t0: now + delay * 1000, dur: K.dur, back, amp, reach: K.reach, rings: kind === 'ultra' && !back && n === 0 })); heard.clear();
        title = { word: WORD(kind, back)[0], t0: now };
        sound.wave(back, K.dur, kind === 'deep' ? 0.75 : 1, K.fronts.map((x) => x[0]), kind === 'ultra' ? 'legatio' : back ? 'edictum' : 'census');
      }
      if (p && !quiet && p.phase === 'lage') sound.chord([46.25, 69.3, 92.5, 138.6]);
      if (p && !quiet && p.phase === 'fertig') sound.chord([46.25, 92.5, 116.54, 138.6, 185]);
      endAt = p && (p.phase === 'fertig' || p.phase === 'abgebrochen') ? (quiet ? 0 : now + 9000) : Infinity;
    }
    firstPoll = false; ping = p?.phase ? p : null;
    if (!ping || !u) return;
    const back = ping.phase === 'zurück', hold = waves.length ? Math.max(0, waves[0].t0 + waves[0].dur * 1000 - now) : 0;   // answers wait until the wave has reached the rim
    for (const id of ping.running) if (!wasRunning.has(id)) {
      const i = u.byId.get(id); if (i === undefined || !(back || kind === 'deep') || !u.bodies[i].node.isBot) continue;
      sparks.push({ t0: now + hold, dur: 1300, from: chiefOf(u, i), to: i, col: TONE['zurück'] });     // the word comes down from the chief (a deep ping sends its bots off like this on the way out, too)
    }
    wasRunning = new Set(ping.running);
    let n = 0;
    for (const [id, mark] of Object.entries(ping.done)) if (!known.has(id)) {
      known.add(id);
      const i = u.byId.get(id), col = MARK[mark]; if (i === undefined || !col) continue;
      const far = !u.bodies[i].node.isBot, at = now + hold + (far ? (n++ % 40) * 22 : (n++ % 6) * 90);   // a contact far out (ultra ping): hundreds answer almost at once
      // the embassy has no way back: the contact's star flares up, and five new ones come into being around it
      const flare = (c: number, t0: number) => {
        bursts.push({ t0, body: c, col: [226, 240, 255] });
        const R = (last?.reach ?? 700) * 0.05;
        for (let k = 0; k < 5; k++) { const a = (k / 5) * TAU + c * 1.7, r = R * (0.6 + 0.5 * ((Math.sin(c * 12.9 + k * 78.2) * 43758.5) % 1 + 1) % 1); born.push({ t0: t0 + 250 + k * 130, body: c, off: [Math.cos(a) * r, Math.sin(a * 2.3 + c) * r * 0.25, Math.sin(a) * r] }); }
      };
      if (far && kind === 'ultra') { flare(i, at); continue; }
      if (kind === 'ultra') {
        bursts.push({ t0: at, body: i, col });
        sparks.push({t0:at,dur:2000,from:i,to:0,col});
        continue;
      }
      bursts.push({ t0: at, body: i, col: far ? [226, 240, 255] : col, small: far });
      sparks.push({ t0: at, dur: 2000, from: i, to: far ? 0 : chiefOf(u, i), col: far ? [214, 232, 255] : col, thin: far });   // the answer goes up to the chief
    }
  }

  // ---------- the real ping: ask the server ----------
  async function poll() {
    if (held || stage || document.hidden) return;   // a staged ping is not talked over by the real state
    try { const r = await fetch('/api/ping'), j = r.ok ? await r.json() as Ping & { legatio?: boolean } | null : null; if (held || stage) return; legatioOk = !!j?.legatio; take(j, performance.now()); void briefing.update(j); void legatioResults.poll(); } catch { /* server away: keep what we know */ }
  }
  void poll(); setInterval(() => void poll(), 2500);

  // ---------- everyday work: the bots that are running right now, ping or no ping (GET /api/bot/runs, read only) ----------
  const work = new Map<string, string | undefined>(), staged = new Map<string, string | undefined>(); let firstRuns = true;   // who is running → who asked
  async function pollRuns() {
    if (document.hidden) return;
    try {
      const r = await fetch('/api/bot/runs'); if (!r.ok) return;
      const runs = await r.json() as { nodeId: string; from?: string; status: string }[], now = performance.now(), u = last?.u;
      const next = new Map<string, string | undefined>(staged), state = new Map<string, string>();
      for (const x of runs) { if (x.status === 'läuft') next.set(x.nodeId, x.from); state.set(x.nodeId, x.status); }
      const own = ping && (ping.phase === 'hin' || ping.phase === 'zurück');   // a ping shows its own bots
      if (u && !firstRuns && !own) {
        for (const [id, from] of next) if (!work.has(id)) {          // an order arrives: a spark from whoever gave it
          const i = u.byId.get(id); if (i === undefined) continue;
          const j = from && from !== 'owner' ? u.byId.get(from) ?? chiefOf(u, i) : 0;
          if (j !== i) sparks.push({ t0: now, dur: 1400, from: j, to: i, col: WORK });
        }
        for (const id of work.keys()) if (!next.has(id)) {                  // done: a ring opens, red if it failed
          const i = u.byId.get(id), from = work.get(id), j = from && from !== 'owner' ? u.byId.get(from) : undefined; if (i === undefined) continue;
          const col = state.get(id) === 'fehlgeschlagen' ? MARK.fehler! : MARK.ok!;
          if (j !== undefined && j !== i) { sparks.push({ t0: now, dur: 1600, from: i, to: j, col }); bursts.push({ t0: now + 1600, body: j, col }); }   // the answer goes back to the bot that asked
          else bursts.push({ t0: now, body: i, col });
        }
      }
      work.clear(); for (const [id, from] of next) work.set(id, from); firstRuns = false;
    } catch { /* server away: keep what we know */ }
  }
  void pollRuns(); setInterval(() => void pollRuns(), 4000);
  /** show a run without starting one (preview only): `from` asks `id` for `seconds` */
  function stageWork(id: string, from?: string, seconds = 20) { staged.set(id, from); void pollRuns(); window.setTimeout(() => { staged.delete(id); void pollRuns(); }, seconds * 1000); }

  // ---------- the staged ping (#ping-demo): the real bots, a played course, no bot is started ----------
  function play(kind: Kind = 'ping', part: 'hin' | 'zurück' = 'hin') {
    const u = last?.u; if (!u || !KINDS[kind]) return;
    if (stage) clearInterval(stage.timer);
    held = true;
    const bots = u.bodies.filter((b) => b.node.isBot), depth: Record<string, number> = {}, K = KINDS[kind];
    for (const b of bots) depth[b.id] = b.path.slice(0, -1).filter((p) => { const j = u.byId.get(p.id); return j !== undefined && u.bodies[j].node.isBot; }).length;
    const deep = Math.max(0, ...Object.values(depth)), rows = Array.from({ length: deep + 1 }, (_, d) => bots.filter((b) => depth[b.id] === d).map((b) => b.id)).filter((r) => r.length);
    // Legatio goes only to the contact bots. There are none yet: twenty contacts stand in for them (all contact stars ring anyway, see frame)
    if (kind === 'ultra') { const all = u.bodies.filter((b) => b.kind === 'person' && !b.node.isBot), far = all.filter((_, n) => n % Math.max(1, Math.floor(all.length / 20)) === 0).slice(0, 20); rows.length = 0; for (const k of Object.keys(depth)) delete depth[k]; for (const b of far) depth[b.id] = 0; if (far.length) rows.push(far.map((b) => b.id)); }
    const id = 'demo-' + Date.now(), LEVEL = kind === 'deep' ? 5200 : 3400, t0 = performance.now(), lead = K.dur * 1000 * 0.75;
    const course = (phase: 'hin' | 'zurück', levels: string[][], t: number): Ping => {
      const k = Math.max(0, t - lead), level = Math.min(levels.length - 1, Math.floor(k / LEVEL)), done: Record<string, Mark> = {}, running: string[] = [];
      levels.forEach((row, l) => row.forEach((x, n) => {
        const h = Math.abs(Math.sin(n * 12.9898 + l * 78.233) * 43758.5453) % 1, end = l * LEVEL + LEVEL * (0.35 + 0.6 * h);
        if (k >= end) done[x] = h < 0.55 ? 'ok' : h < 0.93 ? 'unverändert' : 'fehler'; else if (t > 0 && l === level) running.push(x);
      }));
      return { id, kind, phase, levels, level, depth, running, done };
    };
    // the way out ends with the picture lying with the owner – and stays there: the Edictum goes out only when he sends it
    const levels = part === 'hin' ? [...rows].reverse() : rows, span = lead + rows.length * LEVEL + 600;
    stage = { t0, timer: window.setInterval(() => {
      const t = performance.now() - t0, now = performance.now();
      if (t < span) { take(course(part, levels, t), now); return; }
      take({ id, kind, phase: part === 'hin' && kind !== 'ultra' ? 'lage' : 'fertig', levels, level: levels.length - 1, depth, running: [], done: {} }, now);
      clearInterval(stage!.timer); stage = null;
    }, 120) };
  }
  // ---------- showing or real: the switch beside the button ----------
  const modeBtn = document.createElement('button'); modeBtn.type = 'button'; sideR.appendChild(modeBtn);
  /** let go of a played course: the real state has the picture again */
  function release() { if (stage) { clearInterval(stage.timer); stage = null; } held = false; ping = null; seenKey = ''; firstPoll = true; void poll(); }
  function setMode(on: boolean) {
    demo = on; if (held) release();
    modeBtn.className = 'vox-mode' + (demo ? '' : ' real'); modeBtn.innerHTML = `<i></i>${demo ? tr('Vorführung', 'Demo') : tr('Echt', 'Live')}`;
    modeBtn.title = demo ? tr('Vorführung: VOX spielt den Ablauf nur vor, es wird kein Bot gestartet. Klick schaltet auf echt.', 'Demo: VOX only plays the course, no bot is started. A click switches to live.') : tr('Echt: VOX startet wirklich Bot-Läufe. Klick schaltet zurück auf Vorführung.', 'Live: VOX really starts bot runs. A click switches back to demo.');
    voxBtn.classList.toggle('play', demo); voxBtn.classList.toggle('real', !demo); menu.classList.toggle('real', !demo);
    if (menu.classList.contains('open')) openMenu(true);
  }
  modeBtn.onclick = () => { setMode(!demo); say(demo ? vt('Vorführung: es wird kein Bot gestartet.', 'Demo: no bot is started.') : vt('Echt: Census, Edictum und Legatio starten jetzt wirklich Bot-Läufe.', 'Live: Think, Act and Find now really start bot runs.')); };
  // ---------- choosing what goes out ----------
  let notice: { text: string; until: number } | null = null;
  /** t is already in the current language (German through voxText, see vt) */
  const say = (t: string) => { notice = { text: t, until: performance.now() + 7000 }; };
  // ---------- the showing "Arbeit": what it looks and sounds like when bots work and talk – nothing is started ----------
  const workBtn = document.createElement('button'); workBtn.type = 'button'; workBtn.className = 'vox-pill show'; workBtn.textContent = tr('Arbeit', 'Work');
  workBtn.title = tr('Vorführung: zeigt, wie es aussieht und klingt, wenn Bots arbeiten und miteinander reden – mit viel Betrieb im Quant. Es wird kein Bot gestartet.', 'Demo: shows what it looks and sounds like when bots work and talk to each other – with a lot going on in Quant. No bot is started.'); sideR.appendChild(workBtn);
  let workShow: number[] = [];
  function stopWork() { for (const t of workShow) clearTimeout(t); workShow = []; staged.clear(); void pollRuns(); workBtn.classList.remove('on'); }
  function playWork() {
    if (workShow.length) { stopWork(); say(vt('Vorführung Arbeit beendet.', 'Work demo ended.')); return false; }
    const u = last?.u; if (!u) return false;
    const isBot = (b: { node: unknown }) => !!(b.node as { isBot?: boolean }).isBot, bots = u.bodies.filter(isBot);
    const qi = u.byId.get('quant') ?? u.bodies.findIndex((b) => /quant/i.test(b.node.title)), q = qi >= 0 ? u.bodies[qi] : null;
    const inQ = q ? bots.filter((b) => b.path.some((x) => x.id === q.id)) : [];
    const crowd = (inQ.length >= 3 ? inQ : bots).slice(0, 14), out = bots.filter((b) => !crowd.includes(b));
    if (crowd.length < 2) { say(vt('Vorführung Arbeit: hier gibt es zu wenige Bots.', 'Work demo: there are too few bots here.')); return false; }
    const at = (ms: number, fn: () => void) => { workShow.push(window.setTimeout(fn, ms)); };
    const run = (ms: number, id: string, from: string | undefined, secs: number) => { at(ms, () => { staged.set(id, from); void pollRuns(); }); at(ms + secs * 1000, () => { staged.delete(id); void pollRuns(); }); };
    const pick = <T,>(a: T[]) => a[Math.floor(Math.random() * a.length)];
    workBtn.classList.add('on'); say(vt(`Vorführung · Arbeit: erst einzelne Bots, dann viel Hin und Her im ${q && inQ.length >= 3 ? q.node.title : 'Baum'}. Es wird nichts gestartet.`, `Demo · Work: first single bots, then a lot of back and forth in ${q && inQ.length >= 3 ? q.node.title : 'the tree'}. Nothing is started.`));
    // first one or two alone, somewhere else …
    const lone = out.length ? out : crowd; run(400, pick(lone).id, undefined, 9); run(2200, pick(lone).id, undefined, 8);
    // … then the head of the branch gives out work, and the talk swells and ebbs
    run(5000, crowd[0].id, undefined, 6);
    for (let k = 1; k < Math.min(5, crowd.length); k++) run(6500 + k * 500, crowd[k].id, crowd[0].id, 5 + Math.random() * 3);
    for (let t = 10000; t < 31000; t += (t > 14000 && t < 26000 ? 650 : 1300) * (0.7 + Math.random() * 0.6)) {
      const a = pick(crowd); let b = pick(crowd); if (b === a) b = crowd[(crowd.indexOf(a) + 1) % crowd.length];
      run(t, a.id, b.id, 3.5 + Math.random() * 4);
    }
    if (out.length) run(17000, crowd[0].id, pick(out).id, 6);   // someone from outside asks into the branch
    at(37000, () => { stopWork(); say(vt('Vorführung Arbeit: zu Ende.', 'Work demo: finished.')); });
    return true;
  }
  workBtn.onclick = () => { sound.unlock(); playWork(); };
  const busy = () => ping?.phase === 'hin' || ping?.phase === 'zurück';
  /** the Edictum may go out when the picture lies with the owner – a finished Legatio in front of it does not take that away (the server has the last word) */
  const edictOk = () => ping?.phase === 'lage' || (!!ping && kindOf(ping) === 'ultra' && !busy());
  function openMenu(open: boolean) {
    disarm();
    if (open) {
      const hint = demo ? tr(' (Vorführung, es wird kein Bot gestartet)', ' (demo, no bot is started)') : '';
      const set = (k: Choice, ok: boolean, tip: string) => { opts[k].b.disabled = !ok; opts[k].tip.textContent = tip; };   // tip: German already through voxText (vt)
      set('census', !busy(), busy() ? vt('Es läuft gerade ein Durchgang.', 'A round is running right now.') : vt('Census · Denken: Ziele, Ergebnisse und nächste Schritte prüfen, von unten nach oben' + (demo ? hint : ' – startet einen Lauf je Bot'), 'Think: check goals, results and next steps, from the bottom up' + (demo ? hint : ' – starts one run per bot')));
      set('edictum', demo ? !busy() : edictOk(), !demo && !edictOk() ? vt('Edictum: erst nach einem Census, wenn die Lage bei dir liegt.', 'Act: only after a Think round, once the picture is with you.') : vt('Edictum · Handeln: Chefs entscheiden, Bots führen Aufträge aus – auch ohne neue Vorgaben' + hint, 'Act: chiefs decide, bots carry out tasks – even without new instructions' + hint));
      set('legatio', (demo || legatioOk) && !busy(), busy() ? vt('Es läuft gerade ein Durchgang.', 'A round is running right now.') : demo ? vt('Legatio · Finden: Kontakt-Bots recherchieren und erweitern dein Netzwerk' + hint, 'Find: contact bots research and grow your network' + hint) : legatioOk ? vt('Legatio · Finden: Kontakt-Bots recherchieren und erweitern dein Netzwerk – startet die Legaten', 'Find: contact bots research and grow your network – starts the envoys') : vt('Legatio: der Server kann sie noch nicht. In der Vorführung ist sie frei.', 'Find: the server cannot do it yet. In the demo it is available.'));
    }
    menu.classList.toggle('open', open); voxBtn.classList.toggle('on', open);
  }
  voxBtn.onclick = () => { sound.unlock(); openMenu(!menu.classList.contains('open')); };
  setMode(true);
  window.addEventListener('pointerdown', (e) => { if (menu.classList.contains('open') && !ui.contains(e.target as Node)) openMenu(false); });
  window.addEventListener('keydown', (e) => { if (e.key === 'Escape') openMenu(false); });
  /** In the demo a staged course; otherwise the real thing: the server starts the bots (POST /api/ping). */
  let armed: { what: Choice; until: number; timer?: number } | null = null;
  const disarm = () => { if (armed) { clearTimeout(armed.timer); opts[armed.what].b.classList.remove('arm'); armed = null; } };
  async function choose(what: Choice) {
    sound.unlock();
    if (demo) { openMenu(false); play(what === 'legatio' ? 'ultra' : 'ping', what === 'edictum' ? 'zurück' : 'hin'); return; }
    if (what === 'legatio' && !legatioOk) return;
    // real: the first click only asks, the second one within a few seconds sends
    if (!armed || armed.what !== what || performance.now() > armed.until) {
      disarm(); armed = { what, until: performance.now() + 6000 }; opts[what].b.classList.add('arm');
      const bots = last?.u.bodies.filter((b) => b.node.isBot).length ?? 0;
      opts[what].tip.textContent = what === 'census' ? tr(`Echt starten? Noch ein Klick, und ${bots || 'alle'} Bots laufen los.`, `Start for real? One more click and ${bots || 'all'} bots set off.`) : what === 'edictum' ? modeName('edictum')+tr(' starten? Noch ein Klick, und die Chefs führen die Arbeitsrunde an.', ' – start? One more click and the chiefs lead the work round.') : tr('Echt starten? Noch ein Klick, und fünf Legaten suchen im Netz (Haiku-Läufe mit Websuche).', 'Start for real? One more click and five envoys search the web (Haiku runs with web search).');
      armed.timer = window.setTimeout(() => { if (menu.classList.contains('open')) openMenu(true); else disarm(); }, 6000);
      return;
    }
    disarm(); openMenu(false);
    try {
      const r = await fetch('/api/ping', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(what === 'legatio' ? { action: 'start', kind: 'ultra' } : { action: what === 'census' ? 'start' : 'back' }) }), j = await r.json() as { ok?: boolean; text?: string };
      if (j.text) say(vt(j.text, j.text)); else if (!r.ok) say(vt('Das ging nicht.', 'That did not work.'));
      firstPoll = false; void poll();
    } catch { say(vt('Keine Verbindung zum Mind-Server.', 'No connection to the Mind server.')); }
  }
  window.addEventListener('hashchange', () => { if (/ping-demo/.test(location.hash) && !demo) setMode(true); });
  (window as unknown as Record<string, unknown>).universePing = { play, openMenu, work: stageWork, /** the showing "Arbeit": starts it, or stops a running one */ showWork: playWork, mode: (showing: boolean) => setMode(showing), get state() { return { kind: kindOf(ping), demo, phase: ping?.phase ?? null, level: ping?.level ?? 0, running: ping?.running.length ?? 0, done: ping ? Object.keys(ping.done).length : 0, waves: waves.length, sparks: sparks.length, bursts: bursts.length, born: born.length, sound: sound.on, music: sound.musicState, lens: lens ? lens.ok : false }; } };

  // ---------- frame ----------
  const v = new THREE.Vector3(), fwd = new THREE.Vector3();
  const labelFont = getComputedStyle(document.documentElement).getPropertyValue('--label-font').trim() || 'system-ui, sans-serif';
  let shown = false, hudText = '';
  /** a circle around the centre in the plane of the disc, as one or more runs of screen points */
  function ring(f: PingFrame, r: number, width: number, col: readonly number[], a: number, live = 0) {
    if (a <= 0.004 || r <= 0) return;
    const N = 144, cp = f.camera.position;
    g.beginPath(); let open = false;
    for (let k = 0; k <= N; k++) {
      const an = (k / N) * TAU, wob = live ? 1 + 0.011 * Math.sin(an * 7 + live * 0.9) + 0.007 * Math.sin(an * 13 - live * 1.4) + 0.004 * Math.sin(an * 31 + live * 2.2) : 1, x = Math.cos(an) * r * wob, z = Math.sin(an) * r * wob;   // the front is alive: it ripples (same as in the lens)
      if ((x - cp.x) * fwd.x + (0 - cp.y) * fwd.y + (z - cp.z) * fwd.z < f.camera.near) { open = false; continue; }
      v.set(x, 0, z).project(f.camera);
      const sx = (v.x * 0.5 + 0.5) * f.w, sy = (0.5 - v.y * 0.5) * f.h;
      if (open) g.lineTo(sx, sy); else { g.moveTo(sx, sy); open = true; }
    }
    g.globalAlpha = 1; g.strokeStyle = rgba(col, a); g.lineWidth = width; g.stroke();
  }
  const at = (f: PingFrame, i: number): [number, number, number] | null => (f.screen[i * 4 + 2] > 0 ? [f.screen[i * 4], f.screen[i * 4 + 1], f.screen[i * 4 + 3]] : null);
  /** where the front of a wave is after s (0 … 1.25 of its run), and when it is at radius x (seconds) */
  const radius = (w: Wave, reach: number, s: number) => reach * w.reach * 1.3 * (1 - Math.pow(1 - s / 1.25, 1.7));
  const arrives = (w: Wave, reach: number, x: number) => { const q = Math.min(1, Math.max(0, x / (reach * w.reach * 1.3))); return 1.25 * w.dur * (1 - Math.pow(1 - q, 1 / 1.7)); };

  let beadAt = 0;
  function frame(f: PingFrame) {
    last = f; lensOn = false;
    const now = f.now, t = now / 1000;
    legatioResults.frame(f.screen[0],f.screen[1]-Math.max(0,f.screen[3]),f.screen[2]>0,f.w,f.h);
    // Original F-sharp-minor generative soundscape, independent of the playlist.
    const location=musicLocation(), manual=isPlaylistPlaying();
    let near=0;
    if(f.on&&location.visiting&&location.enabled&&!manual&&f.centreSize){
      const d=Math.hypot(f.camera.position.x-f.P[0],f.camera.position.y-f.P[1],f.camera.position.z-f.P[2])/f.centreSize;
      near=1-Math.max(0,Math.min(1,Math.log(Math.max(d,4)/4)/Math.log(32/4)));
    }
    sound.blackHole(near);
    sound.music(now,f.on&&location.enabled&&!manual&&!location.visiting);
    { const dtS = Math.min(0.1, Math.max(0, (now - beadAt) / 1000)); beadAt = now;
      const busy = ping && (ping.phase === 'hin' || ping.phase === 'zurück') ? 2 : 0, n = work.size + busy;
      if (f.on && n > 0) {
        const each = 0.42 / (1 + n * 0.05);                                  // beads a second for each one at work
        for (const [id, from] of work) if (Math.random() < each * dtS * (from && from !== 'owner' ? 1.5 : 1)) { const i = f.u.byId.get(id); let h = 0; for (let k = 0; k < id.length; k++) h = (h * 31 + id.charCodeAt(k)) % 9973; sound.bead(h / 9973, i === undefined ? 0 : panOf(i), now, !!from && from !== 'owner', n); }
        if (busy && Math.random() < each * busy * dtS) sound.bead(Math.random(), Math.random() * 1.4 - 0.7, now, false, n);
      }
    }
    if (ping && now > endAt) { ping = null; if (held) release(); }
    const live = f.on && (!!ping || !!title || work.size > 0 || born.length > 0 || waves.length > 0 || sparks.length > 0 || bursts.length > 0);
    // the small status line at the top
    if (ui.hidden === f.on) ui.hidden = !f.on;
    if (notice && now > notice.until) notice = null;
    const p = ping, open = menu.classList.contains('open');
    let line = notice?.text ?? '';
    if (!line && p) {
      const name = kindName(kindOf(p)), total = p.levels.reduce((s, r) => s + r.length, 0), done = Object.keys(p.done).length;
      line = (held ? tr('Vorführung · ', 'Demo · ') : '') + (p.phase === 'lage' ? '' : p.phase === 'fertig' ? tr(`${name} · fertig`, `${name} · done`) : p.phase === 'abgebrochen' ? tr(`${name} · abgebrochen`, `${name} · cancelled`)
        : tr(`${[...new Set([name, ...WORD(kindOf(p), p.phase === 'zurück')])].join(' · ')} · Ebene ${Math.min(p.level + 1, p.levels.length)}/${p.levels.length} · ${done}/${total}`, `${[...new Set([name, ...WORD(kindOf(p), p.phase === 'zurück')])].join(' · ')} · level ${Math.min(p.level + 1, p.levels.length)}/${p.levels.length} · ${done}/${total}`));
    }
    if ((!line || (!notice && p?.phase === 'lage')) && work.size) { const head = line ? line + ' · ' : ''; const names = [...work].map(([id, from]) => { const i = f.u.byId.get(id), j = from && from !== 'owner' ? f.u.byId.get(from) : undefined; return i === undefined ? '' : (j !== undefined && j !== i ? f.u.bodies[j].node.title + ' ↔ ' : '') + f.u.bodies[i].node.title; }).filter(Boolean); line = names.length > 3 ? tr(`${head}${names.length} Bots arbeiten`, `${head}${names.length} bots working`) : names.length ? `${head}${names.join(', ')} ${names.length > 1 ? tr('arbeiten', 'are working') : tr('arbeitet', 'is working')}` : line; }
    if (line !== hudText) { hudText = line; text.textContent = line; }
    const want = !!line && !open;
    if (want !== (text.style.display !== 'none')) text.style.display = want ? '' : 'none';
    const card = document.getElementById('card'), right = card && !card.hidden ? card.offsetWidth + 24 : 14;   // beside the info card, not under it
    if (soundBtn.dataset.r !== String(right)) { soundBtn.dataset.r = String(right); soundBtn.style.right = right + 'px'; readerBtn.style.right=(right+40)+'px'; usageBtn.style.right=(right+80)+'px'; usagePanel.style.right=right+'px'; }
    if (live !== shown) { shown = live; cv.style.display = live ? 'block' : 'none'; }
    if (!live) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2), W = Math.round(f.w * dpr), H = Math.round(f.h * dpr);
    if (cv.width !== W || cv.height !== H) { cv.width = W; cv.height = H; }
    g.setTransform(dpr, 0, 0, dpr, 0, 0); g.clearRect(0, 0, f.w, f.h); g.globalCompositeOperation = 'lighter'; g.lineCap = 'round'; g.lineJoin = 'round';
    const n = f.u.bodies.length, centre = at(f, 0); f.camera.getWorldDirection(fwd);

    // the waves: what they move is the lens's work (after()); here only the finest light on the front
    fronts.fill(0);
    waves = waves.filter((w) => now - w.t0 < w.dur * 1250);
    waves.forEach((w, wi) => {
      const s = (now - w.t0) / 1000 / w.dur; if (s < 0) return;
      const col = TONE[w.back ? 'zurück' : 'hin'], R = radius(w, f.reach, s), fade = Math.min(1, s * 10) * Math.pow(Math.max(0, 1 - s / 1.25), 0.7) * w.amp, glass = !!lens?.ok;
      if (wi < 4) { fronts.set([R, f.reach * 0.03 * fade, f.reach * (0.034 + 0.03 * s), 0], wi * 4); lensOn = true; lensMax = f.reach * w.reach * 1.4; lensTone = col; }
      ring(f, R, 1, [255, 255, 255], (glass ? 0.2 : 0.7) * fade, t + wi); ring(f, R, glass ? 9 : 16, col, (glass ? 0.035 : 0.12) * fade, t + wi);
      // glints of the countless small stars as the front passes them
      for (let k = 0; k < 90; k++) {
        const h = Math.abs(Math.sin(k * 127.1 + wi * 17 + Math.floor(t * 7 + k * 0.37) * 311.7) * 43758.5453) % 1, h2 = (h * 7919) % 1, an = (k / 90) * TAU + h * 0.6, rr = R * (1.004 - h2 * 0.07);
        v.set(Math.cos(an) * rr, (h - 0.5) * f.reach * 0.02, Math.sin(an) * rr);
        if ((v.x - f.camera.position.x) * fwd.x + (v.y - f.camera.position.y) * fwd.y + (v.z - f.camera.position.z) * fwd.z < f.camera.near) continue;
        v.project(f.camera);
        glow((v.x * 0.5 + 0.5) * f.w, (0.5 - v.y * 0.5) * f.h, 1.6 + h2 * 3.2, h > 0.5 ? [255, 255, 255] : col, fade * (1 - h2) * 0.75);
      }
      if (!f.blackHole && centre && s < 0.25) glow(centre[0], centre[1], Math.max(70, centre[2] * 11) * (1 + s * 5), col, Math.pow(1 - s / 0.25, 2) * 0.7 * w.amp);   // the light it starts with
      // every star it passes lights up for a moment; the bots hum
      const ts = s * w.dur;
      for (let i = 1; i < n; i++) {
        if (f.screen[i * 4 + 2] <= 0) continue;
        const d = Math.hypot(f.P[i * 3], f.P[i * 3 + 2]); if (d > f.reach * w.reach * 1.3) continue;
        const since = ts - arrives(w, f.reach, d); if (since < 0 || since > 2.6) continue;
        const e = Math.exp(-since * 2) * Math.min(1, w.amp), b = f.u.bodies[i], px = f.screen[i * 4 + 3];
        glow(f.screen[i * 4], f.screen[i * 4 + 1], Math.max(b.node.isBot ? 8 : 4, px * 2.4) * (1 + e), col, e * (b.node.isBot ? 0.9 : 0.5));
        if (wi === 0 && b.node.isBot && !heard.has(i)) { heard.add(i); sound.bell(b.seed, panOf(i), now); }
        // the embassy goes to all contacts: every contact star rings as the wave reaches it, whether a bot works on it or not
        if (w.rings && b.kind === 'person' && !b.node.isBot && !heard.has(i)) { heard.add(i); bursts.push({ t0: now, body: i, col: [226, 240, 255], small: true }); }
      }
    });
    // the word of what goes out, small above the centre: it strikes with the wave and is gone again
    if (title) {
      const s = (now - title.t0) / 4200;
      if (s >= 1) title = null;
      else {
        const hit = Math.min(1, s / 0.05), a = hit * (s < 0.6 ? 1 : Math.pow(1 - (s - 0.6) / 0.4, 2)), grow = 1 + 0.5 * Math.pow(1 - hit, 2) + 0.06 * s;
        const x = centre ? centre[0] : f.w / 2, y = centre ? centre[1] - Math.max(30, centre[2] * 2.2) - 16 : f.h * 0.3, px = Math.max(13, Math.min(22, f.w / 60)) * grow;
        g.globalAlpha = a; g.font = `600 ${px.toFixed(1)}px ${labelFont}`; g.textAlign = 'center'; g.textBaseline = 'alphabetic';
        (g as CanvasRenderingContext2D & { letterSpacing?: string }).letterSpacing = `${(px * (0.42 + 0.25 * s)).toFixed(1)}px`;
        g.shadowColor = 'rgba(190,215,255,0.9)'; g.shadowBlur = 18 * (1.4 - s); g.fillStyle = '#fff';
        g.fillText(title.word.toUpperCase(), x + px * 0.2, y);
        g.shadowBlur = 0; (g as CanvasRenderingContext2D & { letterSpacing?: string }).letterSpacing = '0px';
      }
    }
    // the picture lies with the owner: the centre breathes
    if (!f.blackHole && ping?.phase === 'lage' && centre) glow(centre[0], centre[1], Math.max(46, centre[2] * 7) * (1 + 0.08 * Math.sin(t * 1.3)), [255, 232, 196], 0.34 + 0.12 * Math.sin(t * 1.3));
    // the level that is working glows
    if (ping && (ping.phase === 'hin' || ping.phase === 'zurück')) {
      const col = TONE[ping.phase], early = waves.length > 0 && now - waves[0].t0 < waves[0].dur * 900;   // not before the wave has been there
      if (!early) for (const id of ping.running) {
        const i = f.u.byId.get(id), p = i === undefined ? null : at(f, i); if (!p || i === undefined) continue;
        const k = 0.5 + 0.5 * Math.sin(t * 3.4 + f.u.bodies[i].seed * 40), far = !f.u.bodies[i].node.isBot;
        if (far) { glow(p[0], p[1], Math.max(5, p[2] * 2.4) * (1 + 0.3 * k), [226, 240, 255], 0.25 + 0.3 * k); continue; }
        glow(p[0], p[1], Math.max(11, p[2] * 3.2) * (1.1 + 0.25 * k), col, 0.4 + 0.3 * k);
        g.globalAlpha = 1; g.strokeStyle = rgba(col, 0.25 + 0.3 * k); g.lineWidth = 1.2; g.beginPath(); g.arc(p[0], p[1], Math.max(8, p[2] * 1.5) + 3 + 2 * k, 0, TAU); g.stroke();
      }
    }
    // everyday work: a bot that is running breathes, and a small light circles it
    const pingRuns = ping && (ping.phase === 'hin' || ping.phase === 'zurück') ? ping.running : null;
    for (const [id, from] of work) {
      if (pingRuns?.includes(id)) continue;
      const i = f.u.byId.get(id), p = i === undefined ? null : at(f, i); if (!p || i === undefined) continue;
      const ph = t * 1.6 + f.u.bodies[i].seed * 40, k = 0.5 + 0.5 * Math.sin(ph), R = Math.max(13, p[2] * 1.7) + 5;
      glow(p[0], p[1], Math.max(30, p[2] * 3.8) * (1.05 + 0.25 * k), WORK, 0.5 + 0.3 * k);
      // two bots talking: a fine arc between the two stars, and light running along it, there and back
      const j = from && from !== 'owner' ? f.u.byId.get(from) : undefined, q = j === undefined || j === i ? null : at(f, j);
      if (q) {
        const dx = p[0] - q[0], dy = p[1] - q[1], d = Math.hypot(dx, dy) || 1, mx = (p[0] + q[0]) / 2 - dy * 0.18, my = (p[1] + q[1]) / 2 + dx * 0.18 - d * 0.06;
        const on = (e: number): [number, number] => { const o = 1 - e; return [o * o * q[0] + 2 * o * e * mx + e * e * p[0], o * o * q[1] + 2 * o * e * my + e * e * p[1]]; };
        g.globalAlpha = 1; g.lineWidth = 1.8; g.strokeStyle = rgba(TALK, 0.6 + 0.2 * k); g.beginPath(); g.moveTo(q[0], q[1]); g.quadraticCurveTo(mx, my, p[0], p[1]); g.stroke();
        g.lineWidth = 7; g.strokeStyle = rgba(TALK, 0.13); g.stroke(); g.lineWidth = 16; g.strokeStyle = rgba(TALK, 0.05); g.stroke();
        const speed = Math.min(0.5, 110 / d);   // about the same pace on screen, near or far
        for (let w = 0; w < 3; w++) {
          const c = (t * speed + w / 3 + f.u.bodies[i].seed) % 2, e = c < 1 ? c : 2 - c;   // out with the question, back with the answer
          for (let m = 0; m < 5; m++) { const ee = Math.min(1, Math.max(0, e - (c < 1 ? 1 : -1) * m * 11 / d)), [x, y] = on(ee); glow(x, y, 13 - m * 2, c < 1 ? TALK : WORK, 1 - m * 0.17); if (!m) glow(x, y, 4, [255, 255, 255], 1); }
        }
        const kq = 0.5 + 0.5 * Math.sin(ph + 2.1); glow(q[0], q[1], Math.max(30, q[2] * 3.8) * (1.05 + 0.25 * kq), TALK, 0.5 + 0.3 * kq);
      }
      g.globalAlpha = 1; g.strokeStyle = rgba(WORK, 0.16 + 0.14 * k); g.lineWidth = 1; g.beginPath(); g.arc(p[0], p[1], R, 0, TAU); g.stroke();
      for (let q = 0; q < 6; q++) { const a = t * 2.2 + f.u.bodies[i].seed * 9 - q * 0.16; glow(p[0] + Math.cos(a) * R, p[1] + Math.sin(a) * R * 0.92, 4.6 - q * 0.5, WORK, 0.9 - q * 0.14); }   // the circling light and its tail
    }
    // a bot is done: a ring opens around it …
    for (let k = bursts.length - 1; k >= 0; k--) {
      const b = bursts[k], s = (now - b.t0) / (b.small ? 700 : 900);
      if (s >= 1) { bursts.splice(k, 1); continue; }
      const p = at(f, b.body); if (s < 0) continue;
      if (!b.rang) { b.rang = true; if (b.small) sound.clink(f.u.bodies[b.body].seed, panOf(b.body), now); else sound.answer(ping?.depth[f.u.bodies[b.body].id] ?? 0, panOf(b.body), ping?.phase === 'zurück'); }
      if (!p) continue;
      const r = Math.max(b.small ? 4 : 8, p[2] * 1.4) + s * (b.small ? 16 : 46);
      g.globalAlpha = 1; g.strokeStyle = rgba(b.col, (1 - s) * (b.small ? 0.6 : 0.8)); g.lineWidth = (b.small ? 1.2 : 2.2) * (1 - s) + 0.4; g.beginPath(); g.arc(p[0], p[1], r, 0, TAU); g.stroke();
      glow(p[0], p[1], Math.max(b.small ? 7 : 12, p[2] * 3) * (1.3 - s * 0.5), b.col, (1 - s) * 0.8);
    }
    // new contacts: a point of light leaves the star, settles beside it and shines there as a small new star for a while
    for (let k = born.length - 1; k >= 0; k--) {
      const b = born[k], s = (now - b.t0) / 1000;
      if (s >= 14) { born.splice(k, 1); continue; }
      if (s < 0 || b.body >= n) continue;
      if (!b.rang) { b.rang = true; sound.clink((f.u.bodies[b.body].seed + k * 0.137) % 1, panOf(b.body), now - 100); }
      const e = 1 - Math.pow(1 - Math.min(1, s / 0.9), 3), j = b.body * 3;
      v.set(f.P[j] + b.off[0] * e, f.P[j + 1] + b.off[1] * e, f.P[j + 2] + b.off[2] * e);
      if ((v.x - f.camera.position.x) * fwd.x + (v.y - f.camera.position.y) * fwd.y + (v.z - f.camera.position.z) * fwd.z < f.camera.near) continue;
      v.project(f.camera);
      const tw = 0.75 + 0.25 * Math.sin(t * 5 + k), a = (s < 0.9 ? 1 : Math.pow(Math.max(0, 1 - (s - 0.9) / 13.1), 0.9)) * tw;
      const bx = (v.x * 0.5 + 0.5) * f.w, by = (0.5 - v.y * 0.5) * f.h, pop = s < 0.9 ? 1 : 1 + 1.6 * Math.exp(-(s - 0.9) * 3.5);   // it flashes as it settles
      glow(bx, by, 11 * pop, [214, 230, 255], a * 0.75); glow(bx, by, 3.4, [255, 255, 255], a);
      const arm = 9 * pop * a; g.strokeStyle = `rgba(240,246,255,${(a * 0.7).toFixed(3)})`; g.lineWidth = 0.8;   // the fine cross of a young star
      g.beginPath(); g.moveTo(bx - arm, by); g.lineTo(bx + arm, by); g.moveTo(bx, by - arm); g.lineTo(bx, by + arm); g.stroke();
    }
    // Communication is a luminous line between the two speakers, never a projectile.
    for (let k=sparks.length-1;k>=0;k--) {
      const sp=sparks[k],s=(now-sp.t0)/sp.dur;if(s>=1){sparks.splice(k,1);continue;}
      if(s<0||sp.from>=n||sp.to>=n||sp.from===sp.to)continue;
      const a=sp.from*4,b=sp.to*4;if(f.screen[a+2]<=0||f.screen[b+2]<=0)continue;
      const ax=f.screen[a],ay=f.screen[a+1],bx=f.screen[b],by=f.screen[b+1];
      const fade=Math.min(1,s*8)*Math.min(1,(1-s)*4);const dx=bx-ax,dy=by-ay,len=Math.hypot(dx,dy);if(len<2)continue;
      const curve=Math.min(28,len*.08),cx=(ax+bx)/2-dy/len*curve,cy=(ay+by)/2+dx/len*curve;
      g.beginPath();g.moveTo(ax,ay);g.quadraticCurveTo(cx,cy,bx,by);g.strokeStyle=rgba(sp.col,fade*.16);g.lineWidth=sp.thin?3:6;g.stroke();
      g.strokeStyle=rgba(sp.col,fade*.78);g.lineWidth=sp.thin?.7:1.4;g.stroke();
    }
    g.globalAlpha = 1; g.globalCompositeOperation = 'source-over';
  }
  /** after the sky has been drawn: the lens shows it again, moved by the wave */
  function after() {
    if (!lens) return;
    if (lensOn && last?.on) lens.draw(last.camera, fronts, lensMax, last.now / 1000, lensTone); else lens.hide();
  }
  // The actual Vox wave also transfers momentum to the disk. Its wake
  // persists for a few seconds after the fast galactic front has passed.
  function holeImpulse(now:number, reach:number, centreSize:number, out:THREE.Vector4){
    out.set(0,0,0,0);
    if(centreSize<=0)return;
    for(const w of waves){
      const age=(now-w.t0)/1000;
      if(age<0||age>4.5)continue;
      const front=radius(w,reach,age/w.dur)/centreSize;
      const strength=(w.back?1.0:w.rings?0.66:0.83)*Math.min(1,age/0.18)*Math.exp(-age*0.85)*(1-THREE.MathUtils.smoothstep(age,3.2,4.5));
      if(strength>out.z)out.set(front,age,strength,w.back?2:w.rings?1:0);
    }
  }
  return { frame, after, holeImpulse };
}
