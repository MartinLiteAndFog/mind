// "Ergosphere" – the second piece for the black hole (named for the region just outside the horizon, where one can
// still turn back and draw energy from the spinning hole – where our civilisation lives), played by real instruments: a film-score reading of the
// place (pipe organ, long low tones, a clock that ticks, an organ figure that keeps turning), with the slow leading
// melody of Beethoven's Moonlight Sonata (op. 27 no. 2, public domain) as its theme. The style elements are borrowed
// from film music in general; no melody of any film score is used.
//
// It is built in sections (SECTIONS, about 7½ minutes before it loops): mostly single voices and small groups – the
// oboe, a clarinet and flute duet, violins swelling high, low strings, horn and cello alone – and three moments where
// everything plays together: the end of a faster "presto" passage of rising bowed arpeggios, a full tutti with the
// theme low in cellos and horns, and a short second tutti with the theme up high.
//
// Nearness decides how much of each section sounds: far away only its core voices, from mid-distance more, and the
// tutti only close to the horizon. Flying away thins it out again.
//
// The sounds are recordings from the Versilian Studios Chamber Orchestra 2 Community Edition (VSCO-2-CE, CC0; the
// organ by Simon Dalzell / Ivy Audio, redistribution granted), cut and compressed into public/universe/horizon/.

const BASE = '/universe/horizon/';
const smooth = (a: number, b: number, x: number) => { const k = Math.max(0, Math.min(1, (x - a) / (b - a))); return k * k * (3 - 2 * k); };

type Inst = 'organ' | 'pedal' | 'oboe' | 'clarinet' | 'flute' | 'horn' | 'cello' | 'bass' | 'viola' | 'violin' | 'violinS' | 'violaS' | 'celloS';
interface Sample { midi: number; file: string; loop: [number, number]; buf?: AudioBuffer }
interface Play { attack?: number; release?: number; pan?: number }

/** equal-power fades for the seams between two passes through a held note */
const FADE_IN = new Float32Array(32).map((_, i) => Math.sin(i / 31 * Math.PI / 2));
const FADE_OUT = FADE_IN.slice().reverse();

/** plays recorded notes: the nearest recorded pitch, retuned; long notes run on by crossfading back into the sustain */
class Sampler {
  ready = false;
  private set = {} as Record<Inst, Sample[]>;
  constructor(private ctx: BaseAudioContext) {}

  async load() {
    const man = await (await fetch(BASE + 'manifest.json')).json() as Record<Inst, Sample[]>;
    await Promise.all(Object.values(man).flat().map(async s => {
      const r = await fetch(BASE + s.file); s.buf = await this.ctx.decodeAudioData(await r.arrayBuffer());
    }));
    this.set = man; this.ready = true;
  }

  play(inst: Inst, m: number, t: number, dur: number, gain: number, to: AudioNode, o: Play = {}) {
    const list = this.set[inst]; if (!list?.length) return;
    let s = list[0]; for (const x of list) if (Math.abs(x.midi - m) < Math.abs(s.midi - m)) s = x;
    const c = this.ctx, buf = s.buf!, rate = Math.pow(2, (m - s.midi) / 12);
    const attack = o.attack ?? 0.03, release = o.release ?? 0.8, end = t + dur + release;
    const env = c.createGain();
    env.gain.setValueAtTime(0, t); env.gain.linearRampToValueAtTime(gain, t + attack);
    env.gain.setValueAtTime(gain, Math.max(t + attack, t + dur)); env.gain.linearRampToValueAtTime(0, end);
    if (o.pan) { const p = c.createStereoPanner(); p.pan.value = o.pan; env.connect(p); p.connect(to); } else env.connect(to);
    // passes through the recording: the first from the start, every further one from the loop point, overlapping by X
    const A = s.loop[0], E = buf.duration - 0.05, X = 0.5;
    let at = t, from = 0;
    for (let pass = 0; pass < 12 && at < end; pass++) {
      const src = c.createBufferSource(), g = c.createGain(), len = (E - from) / rate, next = at + len - X;
      src.buffer = buf; src.playbackRate.value = rate;
      if (pass > 0) g.gain.setValueCurveAtTime(FADE_IN, at, X);
      const chain = len > 2 * X + 0.05 && next < end;   // short recordings (or ones played far up) simply end
      if (chain) g.gain.setValueCurveAtTime(FADE_OUT, next, X);
      src.connect(g); g.connect(env); src.start(at, from); src.stop(Math.min(end, at + len) + 0.02);
      if (!chain) break;
      at = next; from = A;
    }
  }
}

/** slow: long notes, room between them */
const BEAT = 1.5;
const BAR = 4 * BEAT;

/** one bar: bass (MIDI) and the chord the organ holds */
interface Bar { bass: number; chord: number[] }
/** eight bars in C sharp minor under the melody: austere, open, mostly root and fifth below */
const HARMONY: Bar[] = [
  { bass: 37, chord: [49, 56, 61, 64] },   // C#m
  { bass: 35, chord: [47, 56, 61, 64] },   // C#m over B
  { bass: 33, chord: [45, 57, 61, 64] },   // A
  { bass: 32, chord: [44, 56, 61, 64] },   // C#m over G# (the melody falls E – D# over it)
  { bass: 37, chord: [49, 56, 61, 64] },   // C#m
  { bass: 33, chord: [45, 57, 61, 66] },   // F#m over A
  { bass: 38, chord: [50, 57, 62, 66] },   // D (the Neapolitan colour)
  { bass: 32, chord: [44, 56, 60, 63] },   // G# – back to the beginning
];
/** the leading melody, slow: [beat in bar, length in beats, MIDI] */
const THEME: [number, number, number][][] = [
  [[0, 1.5, 68], [1.5, 0.5, 68], [2, 2, 68]],
  [[0, 1.5, 68], [1.5, 0.5, 68], [2, 2, 69]],
  [[0, 2, 68], [2, 2, 66]],
  [[0, 3, 64], [3, 1, 63]],
  [[0, 1.5, 64], [1.5, 0.5, 64], [2, 2, 64]],
  [[0, 1.5, 66], [1.5, 0.5, 66], [2, 2, 68]],
  [[0, 2, 69], [2, 1, 68], [3, 1, 66]],
  [[0, 4, 68]],
];
/** a small accompanying line for the violas in the tutti parts: moving where the theme holds, always inside the chord */
const COUNTER: [number, number, number][][] = [
  [[1, 1, 61], [2, 1, 63], [3, 1, 64]],
  [[0, 2, 64], [2, 1, 61], [3, 1, 59]],
  [[0, 2, 61], [2, 2, 64]],
  [[0, 2, 61], [2, 2, 56]],
  [[1, 1, 56], [2, 1, 59], [3, 1, 61]],
  [[0, 2, 61], [2, 2, 57]],
  [[0, 2, 62], [2, 2, 57]],
  [[0, 2, 63], [2, 2, 60]],
];
/** the organ figure: eight eighths per bar over the chord (index into the chord, +12) – rising, turning, falling back */
const FIGURE = [1, 2, 3, 2, 1, 2, 3, 2];

/** the form: sections of eight (or four) bars; four-bar sections take the second half of the harmony, so they close on G#.
 *  Mostly single voices and small groups; three moments where everything plays together (presto end, tutti, tutti 2). */
type Sec = 'organ' | 'oboe' | 'high' | 'duet' | 'presto' | 'tutti' | 'fade' | 'deep' | 'oboe2' | 'tutti2' | 'still';
const SECTIONS: { name: Sec; bars: number; clock: boolean }[] = [
  { name: 'organ', bars: 8, clock: true },    // pedal and the turning organ figure – the way in
  { name: 'oboe', bars: 8, clock: true },     // the theme on the oboe over soft organ
  { name: 'high', bars: 8, clock: false },    // breathing: violins and violas swell high and recede
  { name: 'duet', bars: 8, clock: true },     // clarinet, then flute, over the organ figure
  { name: 'presto', bars: 8, clock: false },  // faster: rising bowed arpeggios, low to high, ending in hammered chords
  { name: 'tutti', bars: 8, clock: false },   // everything: the theme in horns and cellos, full organ, strings
  { name: 'fade', bars: 8, clock: true },     // horn, then cello, alone over the pedal
  { name: 'deep', bars: 4, clock: true },     // low strings, quiet
  { name: 'oboe2', bars: 8, clock: true },    // the theme on the oboe again, the clarinet a third or sixth below
  { name: 'tutti2', bars: 4, clock: false },  // the second half of the theme up high: violins and flute, organ, horns
  { name: 'still', bars: 4, clock: true },    // almost nothing: pedal, soft organ, the clock
];
const START = SECTIONS.map((_, i) => SECTIONS.slice(0, i).reduce((a, s) => a + s.bars, 0));
const LOOP_BARS = SECTIONS.reduce((a, s) => a + s.bars, 0);

/** nearness decides how much of each section sounds: the core always, more from mid-distance, the tutti only close */
const LAYERS = {
  core: [0.0, 0.15],
  clock: [0.12, 0.35],
  more: [0.3, 0.6],
  tutti: [0.6, 0.9],
} as const;
type Layer = keyof typeof LAYERS;

/** the highest chord tone at least a minor third below the melody note – the second voice, always in the chord */
const below = (mel: number, chord: number[]) => {
  let best = mel - 12; for (const c of chord) for (let o = -24; o <= 24; o += 12) { const m = c + o; if (m <= mel - 3 && m > best) best = m; }
  return best;
};

export class Ergosphere {
  private master: GainNode;
  private layer = {} as Record<Layer, GainNode>;
  private level = {} as Record<Layer, number>;
  private near = 0;
  private nextBeat = 0; private beat = 0; private running = false;
  private noise: AudioBuffer;
  private sampler: Sampler;
  /** resolves once the recordings are decoded (the offline render waits for it) */
  readonly loaded: Promise<void>;

  constructor(private ctx: BaseAudioContext, out: AudioNode) {
    const c = ctx;
    this.master = c.createGain(); this.master.gain.value = 0; this.master.connect(out);
    for (const k of Object.keys(LAYERS) as Layer[]) { const g = c.createGain(); g.gain.value = 0; g.connect(this.master); this.layer[k] = g; this.level[k] = 0; }
    const len = Math.floor(c.sampleRate * 1.2); this.noise = c.createBuffer(1, len, c.sampleRate);
    const d = this.noise.getChannelData(0); for (let i = 0; i < len; i++) d[i] = Math.random() * 2 - 1;
    this.sampler = new Sampler(c);
    this.loaded = this.sampler.load().catch(e => console.warn('event horizon: samples not loaded', e));
  }

  update(near: number, on: boolean) {
    const c = this.ctx, now = c.currentTime;
    this.near += (Math.max(0, Math.min(1, near)) - this.near) * 0.04;
    const audible = on && this.near > 0.01 && this.sampler.ready;
    this.master.gain.setTargetAtTime(audible ? 0.95 * smooth(0, 0.06, this.near) : 0, now, audible ? 1.5 : 0.9);
    for (const k of Object.keys(LAYERS) as Layer[]) {
      const [a, b] = LAYERS[k], v = audible ? smooth(a, b, this.near) : 0;
      if (Math.abs(v - this.level[k]) > 0.004) { this.layer[k].gain.setTargetAtTime(v, now, 2); this.level[k] = v; }
    }
    if (!audible) { if (this.running && this.master.gain.value < 0.002) this.running = false; if (!this.running) return; }
    if (!this.running) { this.running = true; this.nextBeat = now + 0.15; }
    while (this.nextBeat < now + 0.8) { this.scheduleBeat(this.nextBeat, this.beat++); this.nextBeat += BEAT; }
  }

  private on(k: Layer) { return this.level[k] > 0.01; }
  private p(inst: Inst, m: number, t: number, dur: number, gain: number, to: Layer, o?: Play) { if (this.on(to)) this.sampler.play(inst, m, t, dur, gain, this.layer[to], o); }

  /** one bar of the theme on one instrument; the last bar of a phrase is held a little longer */
  private melody(inst: Inst, oct: number, hb: number, t: number, gain: number, to: Layer, pan = -0.1) {
    for (const [at, len, m] of THEME[hb]) this.p(inst, m + oct, t + at * BEAT, (hb === 7 ? 4.4 : len * 0.97) * BEAT, gain, to, { attack: 0.08, release: hb === 7 ? 1.6 : 0.6, pan });
  }
  private counter(hb: number, t: number, gain: number, to: Layer) {
    for (const [at, len, m] of COUNTER[hb]) this.p('viola', m, t + at * BEAT, len * BEAT * 1.02, gain, to, { attack: 0.18, release: 0.9, pan: 0.35 });
  }
  private figure(h: Bar, t: number, inBar: number, gain: number, to: Layer) {
    for (let i = 0; i < 2; i++) { const k = FIGURE[inBar * 2 + i]; this.p('organ', h.chord[k] + 12, t + i * BEAT / 2, BEAT / 2 * 0.9, gain, to, { attack: 0.03, release: 0.35, pan: k === 3 ? 0.3 : k === 1 ? -0.3 : 0 }); }
  }
  private chord(h: Bar, t: number, gain: number, to: Layer, oct = 0, dur = BAR) {
    h.chord.forEach((m, i) => this.p('organ', m + oct, t, dur, gain / (1 + i * 0.12), to, { attack: 0.6, release: 1.2, pan: [-0.35, -0.1, 0.1, 0.35][i] }));
  }

  private scheduleBeat(t: number, n: number) {
    const pos = Math.floor(n / 4) % LOOP_BARS, inBar = n % 4, first = inBar === 0;
    let s = 0; while (pos >= START[s] + SECTIONS[s].bars) s++;
    const sec = SECTIONS[s], b = pos - START[s], hb = sec.bars === 4 ? b + 4 : b, h = HARMONY[hb];
    if (sec.clock && !(sec.name === 'organ' && b < 4)) this.tick(t, first ? 0.06 : 0.04);

    switch (sec.name) {
      case 'organ':   // the way in: pedal, the figure from the start, the chord joins from mid-distance
        if (first) this.p('pedal', h.bass, t, BAR, 0.26, 'core', { attack: 1.5, release: 1.5 });
        this.figure(h, t, inBar, 0.07 * Math.min(1, 0.5 + b / 8), 'core');
        if (first && b >= 4) this.chord(h, t, 0.05, 'more');
        break;
      case 'oboe':
        if (first) { this.melody('oboe', 0, hb, t, 0.42, 'core'); this.chord(h, t, 0.06, 'core'); this.p('pedal', h.bass, t, BAR, 0.18, 'more', { attack: 1.5, release: 1.5 }); }
        if (first && b % 2 === 0) this.p('cello', h.bass + 12, t, BAR * 2, 0.05, 'more', { attack: 3, release: 2.5, pan: -0.3 });
        break;
      case 'high': {   // swell and recede over two bars each: violins on top, violas in the middle
        if (!first || b % 2) break;
        const swell = { attack: BAR * 0.95, release: BAR * 0.9 };
        this.p('violin', h.chord[3] + 12, t, BAR * 1.1, 0.085, 'core', { ...swell, pan: 0.3 });
        this.p('violin', h.chord[2] + 12, t + 0.3, BAR * 1.1, 0.06, 'more', { ...swell, pan: -0.15 });
        this.p('viola', h.chord[1], t, BAR * 1.1, 0.06, 'more', { ...swell, pan: -0.35 });
        this.p('pedal', h.bass, t, BAR * 2, 0.12, 'core', { attack: 3, release: 2.5 });
        break;
      }
      case 'duet':     // clarinet for four bars, then the flute an octave higher
        if (first) { this.melody(b < 4 ? 'clarinet' : 'flute', b < 4 ? 0 : 12, hb, t, b < 4 ? 0.38 : 0.34, 'core', b < 4 ? -0.15 : 0.15); this.p('pedal', h.bass, t, BAR, 0.16, 'core', { attack: 1.5, release: 1.5 }); }
        this.figure(h, t, inBar, 0.05, 'more');
        if (first && b % 2 === 0) this.p('viola', h.chord[1], t, BAR * 2, 0.04, 'more', { attack: 3, release: 2, pan: 0.35 });
        break;
      case 'presto': { // bowed arpeggios rising through the chord, bound together, each beat a step higher: cellos up to violins
        const pcs = new Set(h.chord.map(m => m % 12)), tones: number[] = [];
        for (let m = h.bass + 12; tones.length < 24; m++) if (pcs.has(m % 12)) tones.push(m);
        const grow = 0.55 + b / 14, step = BEAT / 4;
        const rnd = (k: number) => { const x = Math.sin(n * 12.9898 + k * 78.233) * 43758.5453; return x - Math.floor(x); };   // the same small variance every loop
        const str = (m: number) => m < 55 ? 'cello' : m < 67 ? 'viola' : 'violin';
        const bow = (m: number, at: number, dur: number, g: number, pan: number) => {   // a held bow stroke, with a little bite from the short stroke
          this.p(str(m), m, at, dur, g, 'core', { attack: 0.025, release: 0.55, pan });
          this.p(`${str(m)}S` as Inst, m, at, 0.2, g * 0.3, 'core', { attack: 0.005, release: 0.2, pan });
        };
        const run = (notes: [number, number, number][], g: number, late = 0) => notes.forEach(([k, len, i], j) =>
          bow(tones[i], t + k * step + (rnd(j) - 0.5) * 0.024 + (j === 0 ? late : 0), len * step * 1.2, g * (0.9 + rnd(j + 7) * 0.2), (k - 1.5) * 0.15));
        if (b < 6) {
          const i0 = b + inBar;
          // every second bar sighs: the last beat lingers on one note, and the next bar comes in a moment late
          if (b % 2 === 1 && inBar === 3) run([[0, 1, i0], [1, 3.8, i0 + 2]], 0.11 * grow);
          else run([[0, 1, i0], [1, 1, i0 + 1], [2, 1, i0 + 2], [3, 1, i0 + 3]], 0.11 * grow, inBar === 0 && b > 0 && b % 2 === 0 ? 0.12 : 0);
        } else if (b === 6) {   // the last bar of the run swings up: sixteenths, then eighths reaching for the top
          if (inBar < 2) run([[0, 1, 6 + inBar], [1, 1, 7 + inBar], [2, 1, 8 + inBar], [3, 1, 9 + inBar]], 0.13);
          else run([[0, 2, 9 + (inBar - 2) * 2], [2, inBar === 3 ? 3 : 2, 10 + (inBar - 2) * 2]], 0.14);
        } else if (first) {     // the arrival: the strings hold the chord and swell into the tutti
          const sw = { attack: 1.2, release: 2.5 };
          this.p('violin', h.chord[3] + 12, t, BAR * 1.05, 0.13, 'core', { ...sw, pan: 0.3 });
          this.p('violin', h.chord[1] + 12, t, BAR * 1.05, 0.1, 'core', { ...sw, pan: -0.1 });
          this.p('viola', h.chord[2], t, BAR * 1.05, 0.1, 'core', { ...sw, pan: -0.35 });
          this.p('cello', h.bass + 12, t, BAR * 1.05, 0.12, 'core', { ...sw, pan: -0.2 });
          this.p('pedal', h.bass, t, BAR, 0.25, 'tutti', { attack: 1.5, release: 2 });
          this.chord(h, t, 0.06, 'tutti');
          for (const [m, pan] of [[h.chord[0], -0.25], [h.chord[1], 0.25]] as const) this.p('horn', m, t + 0.4, BAR * 0.95, 0.12, 'tutti', { attack: 1.5, release: 1.5, pan });
        }
        if (first && b < 7) { this.p('pedal', h.bass, t, BAR, 0.14 * grow, 'more', { attack: 1, release: 1 }); if (b >= 4) this.chord(h, t, 0.05, 'more'); }
        break;
      }
      case 'tutti':    // the Beethoven moment: the theme low and wide, everything underneath
        if (!first) break;
        this.melody('cello', -12, hb, t, 0.42, 'core', -0.2);
        this.chord(h, t, 0.07, 'core');
        this.melody('horn', -12, hb, t, 0.34, 'tutti', 0.2);
        this.melody('violin', 12, hb, t, 0.16, 'tutti', 0.1);
        this.counter(hb, t, 0.15, 'more');
        this.p('pedal', h.bass, t, BAR, 0.28, 'more', { attack: 0.8, release: 1.5 });
        this.chord(h, t, 0.07, 'tutti', -12);
        this.p('violin', h.chord[2] + 12, t, BAR, 0.05, 'tutti', { attack: 1, release: 1.5, pan: 0.4 });
        for (const [m, pan] of [[h.chord[0], -0.25], [h.chord[1], 0.25]] as const) this.p('horn', m, t + 0.2, BAR * 0.95, 0.12, 'tutti', { attack: 1, release: 1, pan });
        if (b % 2 === 0) this.p('bass', h.bass, t, BAR * 2, 0.09, 'tutti', { attack: 1.5, release: 2 });
        break;
      case 'fade':     // horn alone, then the cello – over the pedal, the organ chord only from mid-distance
        if (!first) break;
        this.melody(b < 4 ? 'horn' : 'cello', -12, hb, t, b < 4 ? 0.36 : 0.4, 'core', b < 4 ? 0.15 : -0.15);
        this.p('pedal', h.bass, t, BAR, 0.2 * (1 - b / 12), 'core', { attack: 1.5, release: 1.5 });
        this.chord(h, t, 0.045 * (1 - b / 10), 'more');
        break;
      case 'deep':     // low strings, quiet and slow
        if (!first || b % 2) break;
        this.p('cello', h.bass + 12, t, BAR * 1.7, 0.07, 'core', { attack: BAR * 0.7, release: 3, pan: -0.25 });
        this.p('cello', h.chord[1], t + 0.5, BAR * 1.7, 0.05, 'core', { attack: BAR * 0.8, release: 3, pan: 0.25 });
        this.p('bass', h.bass, t, BAR * 1.7, 0.06, 'more', { attack: BAR * 0.8, release: 3 });
        break;
      case 'oboe2':    // the theme again, the clarinet now singing with it, always inside the chord
        if (!first) break;
        this.melody('oboe', 0, hb, t, 0.4, 'core', -0.15);
        if (b >= 2) for (const [at, len, m] of THEME[hb]) this.p('clarinet', below(m, h.chord), t + at * BEAT, (hb === 7 ? 4.4 : len * 0.97) * BEAT, 0.24, 'more', { attack: 0.12, release: 0.8, pan: 0.3 });
        this.chord(h, t, 0.05, 'core');
        this.p('pedal', h.bass, t, BAR, 0.15, 'core', { attack: 1.5, release: 1.5 });
        break;
      case 'tutti2':   // the second half of the theme up high, carried by everything
        if (!first) break;
        this.melody('violin', 12, hb, t, 0.2, 'core', 0.1);
        this.melody('flute', 12, hb, t, 0.22, 'more', -0.2);
        this.counter(hb, t, 0.14, 'more');
        this.chord(h, t, 0.07, 'core');
        this.chord(h, t, 0.06, 'tutti', -12);
        this.p('pedal', h.bass, t, BAR, 0.28, 'tutti', { attack: 0.8, release: 1.5 });
        for (const [m, pan] of [[h.chord[0], -0.25], [h.chord[1], 0.25]] as const) this.p('horn', m, t + 0.2, BAR * 0.95, 0.13, 'tutti', { attack: 1, release: 1, pan });
        break;
      case 'still':    // almost nothing before it all begins again
        if (!first) break;
        this.p('pedal', h.bass, t, BAR, 0.16 * (1 - b / 6), 'core', { attack: 1.5, release: 2 });
        if (b < 2) this.chord(h, t, 0.04, 'core');
        break;
    }
  }

  /** the clock: a short, dry knock */
  private tick(t: number, gain: number) {
    if (!this.on('clock')) return;
    const c = this.ctx, s = c.createBufferSource(), bp = c.createBiquadFilter(), g = c.createGain();
    s.buffer = this.noise; bp.type = 'bandpass'; bp.frequency.value = 2600; bp.Q.value = 7;
    g.gain.setValueAtTime(gain, t); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.045);
    s.connect(bp); bp.connect(g); g.connect(this.layer.clock); s.start(t, Math.random() * 0.5); s.stop(t + 0.06);
  }
}
