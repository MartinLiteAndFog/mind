import {createSpeechDucker} from './audio-ducking.ts';
import processorUrl from './voice-input.worklet.js?url';

function wav(chunks: Float32Array[], rate: number) {
  const count = chunks.reduce((n, chunk) => n + chunk.length, 0);
  const bytes = new ArrayBuffer(44 + count * 2),
    data = new DataView(bytes);
  const tag = (at: number, s: string) => [...s].forEach((c, i) => data.setUint8(at + i, c.charCodeAt(0)));
  tag(0, 'RIFF');
  data.setUint32(4, bytes.byteLength - 8, true);
  tag(8, 'WAVE');
  tag(12, 'fmt ');
  data.setUint32(16, 16, true);
  data.setUint16(20, 1, true);
  data.setUint16(22, 1, true);
  data.setUint32(24, rate, true);
  data.setUint32(28, rate * 2, true);
  data.setUint16(32, 2, true);
  data.setUint16(34, 16, true);
  tag(36, 'data');
  data.setUint32(40, count * 2, true);
  let i = 44;
  for (const chunk of chunks)
    for (const sample of chunk) {
      data.setInt16(i, Math.round(Math.max(-1, Math.min(1, sample)) * 32767), true);
      i += 2;
    }
  return new Blob([bytes], { type: 'audio/wav' });
}

export async function voiceInput(
  signal: AbortSignal,
  host: {
    mode(): 'waiting' | 'barge' | 'muted';
    preferences?(): { pause: number };
    sensitivity(): 'niedrig' | 'normal' | 'hoch';
    level(value: number): void;
    interrupt(): void;
    utterance(audio: Blob): void;
  },
) {
  const ctx = new AudioContext();
  const duck = createSpeechDucker();
  let stream: MediaStream | undefined;
  const close = () => {
    duck(false);
    stream?.getTracks().forEach((t) => t.stop());
    if (ctx.state !== 'closed') void ctx.close();
  };
  signal.addEventListener('abort', close, { once: true });
  try {
    await ctx.resume();
    stream = await navigator.mediaDevices.getUserMedia({
      audio: { echoCancellation: true, noiseSuppression: true, autoGainControl: true, channelCount: 1 },
    });
    signal.throwIfAborted();
    await ctx.audioWorklet.addModule(processorUrl);
    signal.throwIfAborted();
    const node = new AudioWorkletNode(ctx, 'mind-input', { numberOfOutputs: 1, outputChannelCount: [1] });
    const silent = ctx.createGain(); silent.gain.value = 0; node.connect(silent).connect(ctx.destination);
    ctx.createMediaStreamSource(stream).connect(node);
    let noiseFloor = 0.002;
    let pre: Float32Array[] = [],
      samples: Float32Array[] = [],
      loud = 0,
      quiet = 0,
      duration = 0;
    function reset() {
      duck(false);
      pre = [];
      samples = [];
      loud = quiet = duration = 0;
    }
    node.port.onmessage = ({ data: chunk }: { data: Float32Array }) => {
      const mode = host.mode();
      const pref = host.preferences?.() ?? { pause: 1.3 };
      if (signal.aborted || mode === 'muted') {
        reset();
        return;
      }
      let power = 0;
      for (const value of chunk) power += value * value;
      const rms = Math.sqrt(power / chunk.length),
        dt = chunk.length / ctx.sampleRate;
      host.level(Math.min(1, rms * 7));
      const sensitivity = host.sensitivity();
      const onset = mode === 'barge'
        ? { niedrig: 0.018, normal: 0.007, hoch: 0.0035 }[sensitivity]
        : 0.009;
      const threshold = Math.max(onset, noiseFloor * (sensitivity === 'hoch' ? 2 : 3));
      if (!samples.length && rms < threshold) noiseFloor += (rms - noiseFloor) * 0.025;
      if (!samples.length) {
        pre.push(chunk);
        if (pre.length > Math.ceil(0.4 / dt)) pre.shift();
        // Syllables have short gaps. Decay the evidence during gaps so a natural
        // interruption can trigger without a sustained tone.
        loud = rms > threshold ? loud + dt : Math.max(0, loud - dt * 0.55);
        // Start reducing scene audio before the speech onset is confirmed.
        duck(loud >= 0.02);
        if (loud < (mode === 'barge' && sensitivity === 'niedrig' ? 0.13 : 0.055)) return;
        duck(true);
        if (mode === 'barge') host.interrupt();
        samples = pre;
        pre = [];
        duck(true);
      } else samples.push(chunk);
      duration += dt;
      quiet = rms > Math.max(0.0035, noiseFloor * 2) ? 0 : quiet + dt;
      if (quiet >= pref.pause || duration >= 90) {
        const audio = wav(samples, ctx.sampleRate);
        reset();
        host.utterance(audio);
      }
    };
    return reset;
  } catch (error) {
    signal.removeEventListener('abort', close);
    close();
    throw error;
  }
}
