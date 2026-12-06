// "Event Horizon" – the music of the black hole at the centre of the space world.
//
// The theme is Beethoven's Moonlight Sonata (op. 27 no. 2, first movement, public domain): the slow triplet arpeggio in
// C sharp minor and the repeated G sharp of its melody. Around it: a deep organ, floating strings, Bach-like
// counterpoint and a slow harmonic build towards the monumental, pulsing organ of a film score.
//
// The piece always runs in time with itself, but every voice has its own threshold of nearness: far away only the
// pedal of the organ is there, coming closer the arpeggio, the strings, the melody, the counterpoint and finally the full
// organ with the pulse join in. Flying away, the voices dissolve again in reverse order. Nothing is scheduled for a
// voice that cannot be heard, and nothing at all while the black hole is far away.

const midi = (m: number) => 440 * Math.pow(2, (m - 69) / 12);
const smooth = (a: number, b: number, x: number) => { const k = Math.max(0, Math.min(1, (x - a) / (b - a))); return k * k * (3 - 2 * k); };

/** seconds per beat; one beat holds one triplet of the arpeggio (Adagio sostenuto) */
const BEAT = 1.05;
const BAR = 4 * BEAT;

/** one half bar: bass note and the three notes of the arpeggio (MIDI) */
interface Half { bass: number; arp: [number, number, number] }
/** eight bars in C sharp minor, two halves each: the harmony of the opening of the sonata, closed into a loop */
const HARMONY: [Half, Half][] = [
  [{ bass: 37, arp: [56, 61, 64] }, { bass: 37, arp: [56, 61, 64] }],   // C#m
  [{ bass: 35, arp: [56, 61, 64] }, { bass: 35, arp: [56, 61, 64] }],   // C#m over B
  [{ bass: 33, arp: [57, 61, 64] }, { bass: 30, arp: [57, 62, 66] }],   // A · D over F#
  [{ bass: 32, arp: [56, 60, 66] }, { bass: 32, arp: [56, 60, 63] }],   // G#7 · G#
  [{ bass: 37, arp: [56, 61, 64] }, { bass: 37, arp: [56, 61, 64] }],   // C#m
  [{ bass: 36, arp: [56, 60, 66] }, { bass: 36, arp: [56, 60, 66] }],   // G#7 over B#
  [{ bass: 37, arp: [56, 61, 64] }, { bass: 33, arp: [57, 61, 66] }],   // C#m · F#m over A
  [{ bass: 32, arp: [56, 61, 63] }, { bass: 32, arp: [56, 60, 63] }],   // G# sus · G#
];
/** the melody: [beat in bar, length in beats, MIDI] – the repeated G sharp in its dotted rhythm, then the line falling home */
const THEME: [number, number, number][][] = [
  [[0, 0.75, 68], [0.75, 0.25, 68], [1, 3, 68]],
  [[0, 0.75, 68], [0.75, 0.25, 68], [1, 1, 68], [2, 2, 69]],
  [[0, 1.5, 69], [1.5, 0.5, 68], [2, 2, 66]],
  [[0, 2, 68], [2, 1, 66], [3, 1, 63]],
  [[0, 0.75, 64], [0.75, 0.25, 64], [1, 3, 64]],
  [[0, 0.75, 66], [0.75, 0.25, 66], [1, 3, 66]],
  [[0, 2, 64], [2, 2, 69]],
  [[0, 2, 68], [2, 2, 63]],
];
/** C sharp harmonic minor, for the passing notes of the counterpoint */
const SCALE = [1, 3, 4, 6, 8, 9, 12].map((x) => x % 12);   // C# D# E F# G# A B#
const inScale = (m: number) => SCALE.includes(((m % 12) + 12) % 12);

/** the voices, quietest first: [from, to] = nearness (0 far … 1 at the horizon) over which each one fades in */
const LAYERS = {
  pedal: [0.0, 0.14],
  arp: [0.08, 0.3],
  strings: [0.22, 0.45],
  melody: [0.38, 0.6],
  counter: [0.52, 0.74],
  organ: [0.66, 0.88],
  pulse: [0.82, 1.0],
} as const;
type Layer = keyof typeof LAYERS;

export class EventHorizon {
  private master: GainNode;
  private layer = {} as Record<Layer, GainNode>;
  private level = {} as Record<Layer, number>;
  private near = 0;
  /** time (AudioContext) of the next beat to schedule, and the beat counter since the start */
  private nextBeat = 0; private beat = 0; private running = false;
  /** the counterpoint remembers where it is */
  private counterNote = 61;
  private vib: OscillatorNode;
  private vibDepth: GainNode;
  private noise: AudioBuffer;

  constructor(private ctx: AudioContext, out: AudioNode) {
    const c = ctx;
    this.master = c.createGain(); this.master.gain.value = 0;
    const warm = c.createBiquadFilter(); warm.type = 'lowpass'; warm.frequency.value = 5200; warm.Q.value = 0.3;
    this.master.connect(warm); warm.connect(out);
    for (const k of Object.keys(LAYERS) as Layer[]) { const g = c.createGain(); g.gain.value = 0; g.connect(this.master); this.layer[k] = g; this.level[k] = 0; }
    // one slow vibrato shared by strings and melody
    this.vib = c.createOscillator(); this.vib.frequency.value = 4.6; this.vibDepth = c.createGain(); this.vibDepth.gain.value = 3.5;
    this.vib.connect(this.vibDepth); this.vib.start();
    const len = Math.floor(c.sampleRate * 0.25); this.noise = c.createBuffer(1, len, c.sampleRate);
    const d = this.noise.getChannelData(0); for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 6);
  }

  /** every frame: near = 0 (far) … 1 (at the horizon); on = sound allowed at all */
  update(near: number, on: boolean) {
    const c = this.ctx, now = c.currentTime;
    // nearness itself glides, so a jump of the camera never jumps in the music
    this.near += (Math.max(0, Math.min(1, near)) - this.near) * 0.04;
    const audible = on && this.near > 0.01;
    this.master.gain.setTargetAtTime(audible ? 0.9 * smooth(0, 0.06, this.near) : 0, now, audible ? 1.2 : 0.8);
    for (const k of Object.keys(LAYERS) as Layer[]) {
      const [a, b] = LAYERS[k], v = audible ? smooth(a, b, this.near) : 0;
      if (Math.abs(v - this.level[k]) > 0.004) { this.layer[k].gain.setTargetAtTime(v, now, 1.6); this.level[k] = v; }
    }
    if (!audible) { if (this.running && this.master.gain.value < 0.002) this.running = false; if (!this.running) return; }
    if (!this.running) { this.running = true; this.nextBeat = now + 0.15; }
    while (this.nextBeat < now + 0.6) { this.scheduleBeat(this.nextBeat, this.beat++); this.nextBeat += BEAT; }
  }

  private on(k: Layer) { return this.level[k] > 0.01; }

  private scheduleBeat(t: number, n: number) {
    const bar = Math.floor(n / 4) % HARMONY.length, inBar = n % 4, half = HARMONY[bar][inBar < 2 ? 0 : 1];
    const cycle = Math.floor(n / (4 * HARMONY.length));   // every pass through the eight bars varies a little
    // the organ pedal: the bass for each half bar, 16' and 8'
    if (this.on('pedal') && inBar % 2 === 0) this.organ(midi(half.bass), t, BEAT * 2.05, this.layer.pedal, [[0.5, 0.5], [1, 0.38], [2, 0.12], [3, 0.05]], 0.11, 0.35);
    // the arpeggio: three notes per beat, the heartbeat of the sonata
    if (this.on('arp')) half.arp.forEach((m, i) => this.keys(midi(m), t + (i * BEAT) / 3, BEAT * 1.6, (i === 0 ? 0.05 : 0.042) * (inBar === 0 && i === 0 ? 1.15 : 1), [-0.25, 0, 0.25][i]));
    // the strings: the chord held over the half bar, floating in slowly
    if (this.on('strings') && inBar % 2 === 0) {
      const chord = [half.bass + 12, ...half.arp.map((m) => m + (cycle % 2 ? 12 : 0))];
      chord.forEach((m, i) => this.strings(midi(m), t, BEAT * 2.2, 0.018 / (1 + i * 0.15), [-0.5, -0.2, 0.15, 0.45][i] ?? 0));
    }
    // the melody: the theme; on every third pass an octave higher, carried by the organ
    if (this.on('melody') && inBar === 0) {
      const up = cycle % 3 === 2 ? 12 : 0;
      for (const [at, len, m] of THEME[bar]) this.lead(midi(m + up), t + at * BEAT, len * BEAT, 0.05, up ? 0.15 : -0.1);
    }
    // counterpoint, Bach-like: a second voice in eighths that moves against the melody, from chord tone to chord tone
    // through the notes of the scale – and from the second pass on, the theme answered as a canon a fifth below
    if (this.on('counter')) {
      const targets = half.arp.map((m) => m - 12).concat(half.arp);
      const melodyUp = (THEME[bar][0]?.[2] ?? 68) >= (THEME[(bar + 7) % 8][0]?.[2] ?? 68);
      const goal = targets.reduce((best, m) => (Math.abs(m - this.counterNote) < Math.abs(best - this.counterNote) && (melodyUp ? m <= this.counterNote : m >= this.counterNote) ? m : best), targets[0]);
      const step = goal > this.counterNote ? 1 : goal < this.counterNote ? -1 : 0;
      let pass = this.counterNote + step; while (step && !inScale(pass)) pass += step;
      this.lead(midi(this.counterNote), t, BEAT * 0.5, 0.028, 0.35, 'counter');
      this.lead(midi(step ? pass : goal), t + BEAT * 0.5, BEAT * 0.5, 0.024, 0.35, 'counter');
      this.counterNote = step ? (Math.abs(goal - pass) <= 2 ? goal : pass + step) : goal;
      if (!inScale(this.counterNote)) this.counterNote = goal;
      if (this.counterNote < 49 || this.counterNote > 68) this.counterNote = half.arp[1] - (this.counterNote > 68 ? 12 : 0);
      if (cycle % 2 === 1 && inBar === 2) for (const [at, len, m] of THEME[bar]) if (at < 2) this.lead(midi(m - 7), t + at * BEAT, Math.min(len, 2) * BEAT, 0.026, -0.4, 'counter');
    }
    // the full organ: the chord as a block with 16', 8', 4' and a mixture, swelling over the half bar
    if (this.on('organ') && inBar % 2 === 0) {
      const chord = [half.bass + 12, half.arp[0], half.arp[1], half.arp[2]];
      chord.forEach((m, i) => this.organ(midi(m), t, BEAT * 2.1, this.layer.organ, [[0.5, 0.3], [1, 0.45], [2, 0.3], [3, 0.12], [4, 0.1], [6, 0.05], [8, 0.035]], 0.035, 0.9, [-0.3, -0.1, 0.1, 0.3][i]));
    }
    // the pulse: the organ chord struck again on every beat, softly accented, and the ticking of a great clock
    if (this.on('pulse')) {
      const top = half.arp[2] + 12;
      this.organ(midi(top), t, BEAT * 0.8, this.layer.pulse, [[1, 0.5], [2, 0.25], [4, 0.08]], inBar === 0 ? 0.03 : 0.022, 0.03, 0.2);
      this.organ(midi(half.arp[0] + 12), t, BEAT * 0.8, this.layer.pulse, [[1, 0.5], [2, 0.25]], 0.02, 0.03, -0.2);
      this.tick(t, inBar === 0 ? 0.05 : 0.03);
      if (inBar === 0) this.organ(midi(half.bass), t, BAR, this.layer.pulse, [[0.5, 0.6], [1, 0.3]], 0.05, 1.8);   // the low swell under it all
    }
  }

  /** an organ pipe set: partials [ratio, amplitude]; a soft chiff at the start, held, released */
  private organ(f: number, t: number, dur: number, to: GainNode, stops: [number, number][], gain: number, attack = 0.08, pan = 0) {
    const c = this.ctx, g = c.createGain(), p = c.createStereoPanner(); p.pan.value = pan;
    g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(gain, t + attack); g.gain.setValueAtTime(gain, t + Math.max(attack, dur - 0.3)); g.gain.linearRampToValueAtTime(0, t + dur + 0.35);
    for (const [r, a] of stops) { const o = c.createOscillator(), og = c.createGain(); o.frequency.value = f * r; o.detune.value = (r * 37) % 5 - 2; og.gain.value = a; o.connect(og); og.connect(g); o.start(t); o.stop(t + dur + 0.4); }
    g.connect(p); p.connect(to);
  }

  /** a soft, dark key: struck, then dying away – the arpeggio */
  private keys(f: number, t: number, dur: number, gain: number, pan: number) {
    const c = this.ctx, g = c.createGain(), lp = c.createBiquadFilter(), p = c.createStereoPanner(); p.pan.value = pan;
    lp.type = 'lowpass'; lp.frequency.setValueAtTime(f * 6, t); lp.frequency.exponentialRampToValueAtTime(f * 1.6, t + dur);
    g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(gain, t + 0.008); g.gain.exponentialRampToValueAtTime(gain * 0.35, t + 0.5); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    for (const [type, k, a] of [['triangle', 1, 1], ['sine', 2, 0.25], ['sine', 3.01, 0.06]] as const) { const o = c.createOscillator(), og = c.createGain(); o.type = type; o.frequency.value = f * k; og.gain.value = a; o.connect(og); og.connect(lp); o.start(t); o.stop(t + dur + 0.05); }
    lp.connect(g); g.connect(p); p.connect(this.layer.arp);
  }

  /** strings: three detuned saws behind a soft filter, slow in and slow out, with the shared vibrato */
  private strings(f: number, t: number, dur: number, gain: number, pan: number) {
    const c = this.ctx, g = c.createGain(), lp = c.createBiquadFilter(), p = c.createStereoPanner(); p.pan.value = pan;
    lp.type = 'lowpass'; lp.frequency.value = Math.min(2600, f * 4); lp.Q.value = 0.5;
    g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(gain, t + 1.3); g.gain.setValueAtTime(gain, t + dur - 0.2); g.gain.linearRampToValueAtTime(0, t + dur + 1.4);
    for (const cents of [-7, 0, 6]) { const o = c.createOscillator(); o.type = 'sawtooth'; o.frequency.value = f; o.detune.value = cents; this.vibDepth.connect(o.detune); o.connect(lp); o.start(t); o.stop(t + dur + 1.5); }
    lp.connect(g); g.connect(p); p.connect(this.layer.strings);
  }

  /** a singing line: flute stop of the organ (8' and a little 4'), breathing in, with vibrato */
  private lead(f: number, t: number, dur: number, gain: number, pan: number, to: Layer = 'melody') {
    const c = this.ctx, g = c.createGain(), p = c.createStereoPanner(); p.pan.value = pan;
    const att = Math.min(0.12, dur * 0.3);
    g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(gain, t + att); g.gain.setValueAtTime(gain * 0.9, t + Math.max(att, dur - 0.08)); g.gain.linearRampToValueAtTime(0, t + dur + 0.25);
    for (const [k, a] of [[1, 1], [2, 0.28], [3, 0.08]] as const) { const o = c.createOscillator(), og = c.createGain(); o.frequency.value = f * k; this.vibDepth.connect(o.detune); og.gain.value = a; o.connect(og); og.connect(g); o.start(t); o.stop(t + dur + 0.3); }
    g.connect(p); p.connect(this.layer[to]);
  }

  /** the ticking: a short, dry knock of wood, far away */
  private tick(t: number, gain: number) {
    const c = this.ctx, s = c.createBufferSource(), bp = c.createBiquadFilter(), g = c.createGain();
    s.buffer = this.noise; bp.type = 'bandpass'; bp.frequency.value = 2400; bp.Q.value = 6; g.gain.value = gain;
    s.connect(bp); bp.connect(g); g.connect(this.layer.pulse); s.start(t);
  }
}
