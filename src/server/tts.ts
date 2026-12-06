// Speech output with real AI voices (OpenAI, ElevenLabs). Keys live only in
// data/secrets.json (file mode 600), never in the map state and never in bot runs.
import { tr } from '../core/i18n.ts';
import { readFileSync, writeFileSync, existsSync, chmodSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';
import { mkdtemp, readFile, rm, writeFile } from 'node:fs/promises';
import { execFile } from 'node:child_process';
import { promisify } from 'node:util';
import { tmpdir } from 'node:os';
import { createHash } from 'node:crypto';
import { DATA_DIR } from './store.ts';
import { meterOneShot } from './usage-meter.ts';
import { audioDuration } from './audio-duration.ts';

const SECRETS = join(DATA_DIR, 'secrets.json');
const CACHE = join(DATA_DIR, 'tts-cache');

export type TtsProvider = 'system' | 'openai' | 'elevenlabs';

export interface TtsSettings {
  provider: TtsProvider;
  readAloud: 'aus' | 'stimme' | 'immer'; // default: aus (off)
  voice: string; // OpenAI: nova, shimmer, …; ElevenLabs: voice id
  openaiKey?: string;
  elevenKey?: string;
  /** ElevenLabs voice per bot (node id → voice id); bots without an entry use `voice`. */
  botVoices?: Record<string, string>;
}

export const OPENAI_VOICES = ['nova', 'shimmer', 'coral', 'sage', 'alloy', 'ash', 'ballad', 'echo', 'fable', 'onyx', 'verse'];
// Public ElevenLabs voices (multilingual with eleven_multilingual_v2)
export const ELEVEN_VOICES: [string, string][] = [
  ['21m00Tcm4TlvDq8ikWAM', 'Rachel'], ['EXAVITQu4vr4xnSDxMaL', 'Sarah'], ['XrExE9yKIg1WjnnlVkGX', 'Matilda'],
  ['pNInz6obpgDQGcFmaJgB', 'Adam'], ['onwK4e9ZLuTAKqWW03F9', 'Daniel'], ['TX3LPaxmHKxFdv7VOQHJ', 'Liam'],
];

export function readTts(): TtsSettings {
  try { return { provider: 'system', voice: '', readAloud: 'aus', ...JSON.parse(readFileSync(SECRETS, 'utf8')).tts }; }
  catch { return { provider: 'system', voice: '', readAloud: 'aus' }; }
}

export const VOICE_ID = /^[A-Za-z0-9]{8,40}$/;
const mask = (k?: string) => (k ? `••••${k.slice(-4)}` : '');

// Best and most natural ElevenLabs model (owner's choice: quality over speed).
export const ELEVEN_MODEL = 'eleven_v4';
let active = 0; const waiting: (() => void)[] = [];
const slot = () => new Promise<void>((res) => { if (active < 2) { active++; res(); } else waiting.push(() => { active++; res(); }); });
const release = () => { active--; waiting.shift()?.(); };

let voiceCache: { key: string; at: number; list: [string, string][] } | null = null;
/** The owner's own ElevenLabs voices ("My Voices"), German first; falls back to the built-in list. */
async function elevenVoices(key?: string): Promise<[string, string][]> {
  if (!key) return ELEVEN_VOICES;
  if (voiceCache && voiceCache.key === key && Date.now() - voiceCache.at < 300000) return voiceCache.list;
  try {
    const r = await fetch('https://api.elevenlabs.io/v2/voices?page_size=100', { headers: { 'xi-api-key': key } });
    if (!r.ok) return ELEVEN_VOICES;
    const vs = ((await r.json()) as { voices: { voice_id: string; name: string; category?: string; labels?: { language?: string } }[] }).voices;
    const rank = (v: (typeof vs)[number]) => (v.labels?.language === 'de' ? 0 : v.category === 'premade' ? 2 : 1);
    const list = vs.sort((a, b) => rank(a) - rank(b)).map((v) => [v.voice_id, `${v.name}${v.labels?.language ? ` (${v.labels.language})` : ''}`] as [string, string]);
    voiceCache = { key, at: Date.now(), list };
    return list;
  } catch { return ELEVEN_VOICES; }
}

export async function publicTts() {
  const t = readTts();
  return { provider: t.provider, voice: t.voice, readAloud: t.readAloud, openaiKey: mask(t.openaiKey), elevenKey: mask(t.elevenKey), openaiVoices: OPENAI_VOICES, elevenVoices: await elevenVoices(t.elevenKey), elevenModel: ELEVEN_MODEL, botVoices: t.botVoices ?? {} };
}

export function saveTts(patch: Partial<TtsSettings>) {
  mkdirSync(DATA_DIR, { recursive: true });
  let all: Record<string, unknown> = {};
  try { all = JSON.parse(readFileSync(SECRETS, 'utf8')); } catch { /* new */ }
  const cur = readTts();
  const next: TtsSettings = { ...cur };
  if (patch.provider) next.provider = patch.provider;
  if (typeof patch.voice === 'string') next.voice = patch.voice;
  if (patch.readAloud && ['aus', 'stimme', 'immer'].includes(patch.readAloud)) next.readAloud = patch.readAloud;
  // empty fields or masked values do not overwrite stored keys
  if (patch.openaiKey && !patch.openaiKey.startsWith('••••')) next.openaiKey = patch.openaiKey.trim();
  if (patch.elevenKey && !patch.elevenKey.startsWith('••••')) next.elevenKey = patch.elevenKey.trim();
  if (patch.botVoices && typeof patch.botVoices === 'object') {
    const bv = { ...(cur.botVoices ?? {}) };
    for (const [id, v] of Object.entries(patch.botVoices)) { if (typeof v === 'string' && VOICE_ID.test(v)) bv[id] = v; else delete bv[id]; }
    next.botVoices = bv;
  }
  all.tts = next;
  writeFileSync(SECRETS, JSON.stringify(all, null, 2));
  chmodSync(SECRETS, 0o600);
  return publicTts();
}

/** Returns MP3 or null (then the browser speaks with the system voice). */
export async function synth(text: string, _fast = false, botVoice?: string, override?: {provider: TtsProvider; voice?: string}): Promise<{ mp3: Buffer } | { error: string } | null> {
  const t = readTts();
  if (override) {
    const defaultVoice = t.provider === override.provider ? t.voice : '';
    t.provider = override.provider;
    t.voice = override.voice || defaultVoice;
  }
  if (t.provider === 'system') return null;
  // A bot's own voice is an ElevenLabs voice id, so it only applies with that provider.
  if (t.provider === 'elevenlabs' && !override?.voice && botVoice && VOICE_ID.test(botVoice)) t.voice = botVoice;
  if (t.provider === 'openai' && !OPENAI_VOICES.includes(t.voice)) t.voice = 'nova';
  if (t.provider === 'elevenlabs' && !VOICE_ID.test(t.voice)) t.voice = ELEVEN_VOICES[0][0];
  const clean = text.replace(/[*`#_>]/g, '').replace(/\s+/g, ' ').trim().slice(0, 1500);
  if (!clean) return null;
  mkdirSync(CACHE, { recursive: true });
  const key = createHash('sha256').update(`${t.provider}|${t.voice}|${ELEVEN_MODEL}|${clean}`).digest('hex').slice(0, 24);
  const file = join(CACHE, `${key}.mp3`);
  if (existsSync(file)) return { mp3: readFileSync(file) };
  let r: Response;
  if (t.provider === 'openai') {
    if (!t.openaiKey) return { error: tr('Kein OpenAI-Schlüssel hinterlegt (Regeln → Vorlesestimme).', 'No OpenAI key stored (Rules → Read-aloud voice).') };
    r = await fetch('https://api.openai.com/v1/audio/speech', {
      method: 'POST',
      headers: { Authorization: `Bearer ${t.openaiKey}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({ model: 'gpt-4o-mini-tts', voice: t.voice || 'nova', input: clean, response_format: 'mp3',
        instructions: tr('Sprich natürlich und warm auf Deutsch, in ruhigem Gesprächstempo, wie ein kompetenter Kollege.', 'Speak naturally and warmly in English, at a calm conversational pace, like a competent colleague.') }),
    });
  } else {
    if (!t.elevenKey) return { error: tr('Kein ElevenLabs-Schlüssel hinterlegt (Regeln → Vorlesestimme).', 'No ElevenLabs key stored (Rules → Read-aloud voice).') };
    // The ElevenLabs plan allows only a few parallel requests: queue them (max 2) and retry when busy (429).
    await slot();
    try {
      for (let i = 0; ; i++) {
        r = await fetch(`https://api.elevenlabs.io/v1/text-to-speech/${t.voice || ELEVEN_VOICES[0][0]}?output_format=mp3_44100_128`, {
          method: 'POST',
          headers: { 'xi-api-key': t.elevenKey, 'Content-Type': 'application/json', Accept: 'audio/mpeg' },
          body: JSON.stringify({ text: clean, model_id: ELEVEN_MODEL, language_code: 'de' }),
        });
        if (r.status !== 429 || i >= 5) break;
        await new Promise((res) => setTimeout(res, 300 * (i + 1)));
      }
    } finally { release(); }
  }
  if (!r.ok) return { error: `${t.provider}: ${r.status} ${(await r.text()).slice(0, 200)}` };
  const mp3 = Buffer.from(await r.arrayBuffer());
  // Store measured units, not an invented charge. ElevenLabs list value is separate from plan credits.
  meterOneShot({ runId: 'tts-' + createHash('sha256').update(key + Date.now()).digest('hex').slice(0, 12), node: 'vorlesen', provider: t.provider === 'openai' ? 'openai' : 'elevenlabs', runtime: 'tts',
    model: t.provider === 'openai' ? 'gpt-4o-mini-tts' : ELEVEN_MODEL, billing: t.provider === 'openai' ? 'api' : 'abo', status: 'fertig', source: 'tts', requests: 1,
    tok: { in: 0, out: 0, cacheRead: 0, cw5m: 0, cw1h: 0, cwUnknown: 0, webSearches: 0 }, tierKnown: true, complete: true, chars: clean.length, seconds:audioDuration(mp3) });
  writeFileSync(file, mp3);
  return { mp3 };
}

/** Synthesizes on the Mac that runs Mind. The client can pause it like any other audio. */
export async function synthMac(text: string): Promise<Buffer> {
  if (process.platform !== 'darwin') throw new Error('Die Mac-Stimme braucht einen Mind-Server auf macOS.');
  const folder = await mkdtemp(join(tmpdir(), 'mind-voice-'));
  const input = join(folder, 'text.txt'), wav = join(folder, 'audio.wav');
  const exec = promisify(execFile);
  try {
    await writeFile(input, text.slice(0, 1500));
    await exec('/usr/bin/say', ['-v', 'Anna', '--file-format=WAVE', '--data-format=LEI16@22050', '-f', input, '-o', wav], {timeout: 10000});
    return await readFile(wav);
  } finally { await rm(folder, {recursive:true, force:true}); }
}
