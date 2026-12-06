import './lang.ts';
import { getLang, tr } from '../core/i18n.ts';

type Voices = {
  provider: Provider;
  voice: string;
  elevenVoices: [string, string][];
  openaiVoices: string[];
  botVoices: Record<string, string>;
};

const providers = ['openai', 'elevenlabs', 'system'] as const;
type Provider = typeof providers[number];
const sensitivities = ['niedrig', 'normal', 'hoch'] as const;
export type Sensitivity = typeof sensitivities[number];

function load(key: string) {
  try { return localStorage.getItem(key); } catch { return null; }
}
function save(key: string, value: string) {
  try { localStorage.setItem(key, value); } catch { /* browser storage unavailable */ }
}

export function talkSettings(button: HTMLButtonElement, panel: HTMLElement, onMute: () => void) {
  const section = document.createElement('section');
  section.className = 'tsettings';
  section.id = 'talk-settings';
  button.setAttribute('aria-controls', section.id);
  panel.append(section);
  function addField(name: string, field: HTMLInputElement | HTMLSelectElement) {
    const label = document.createElement('label');
    label.append(name, field);
    section.append(label);
  }

  const enabled = document.createElement('input');
  enabled.type = 'checkbox';
  enabled.checked = load('mind-universe-speak') !== '0';
  enabled.onchange = () => {
    save('mind-universe-speak', enabled.checked ? '1' : '0');
    if (!enabled.checked) onMute();
  };
  addField(tr('Sprachausgabe', 'Voice output'), enabled);

  const engine = document.createElement('select');
  engine.add(new Option('ChatGPT (OpenAI)', 'openai'));
  engine.add(new Option('ElevenLabs', 'elevenlabs'));
  engine.add(new Option('Mac (Anna)', 'system'));
  const savedProvider = load('mind-universe-tts-provider') as Provider;
  engine.value = providers.includes(savedProvider) ? savedProvider : 'openai';
  addField(tr('Anbieter', 'Provider'), engine);
  const voice = document.createElement('select');
  addField(tr('Stimme', 'Voice'), voice);
  const level = document.createElement('select');
  const levelNames: Record<Sensitivity, string> = getLang() === 'de' ? { niedrig: 'Niedrig', normal: 'Normal', hoch: 'Hoch' } : { niedrig: 'Low', normal: 'Normal', hoch: 'High' };   // stored values stay German
  for (const name of sensitivities) level.add(new Option(levelNames[name], name));
  addField(tr('Empfindlichkeit beim Reinreden', 'Sensitivity to interruptions'), level);
  const status = document.createElement('div');
  status.setAttribute('role','status');
  section.append(status);

  let bot: string | null = null;
  let request = 0;
  let voices: Voices | undefined;
  const provider = () => engine.value as Provider;
  const sensitivityKey = () => 'mind-interruption-' + (bot ?? 'mind');
  const voiceKey = () => 'mind-universe-voice-' + provider() + '-' + (bot ?? 'mind');
  function close() {
    ++request;
    section.hidden = true;
    button.setAttribute('aria-expanded','false');
  }
  function display() {
    const selected = provider();
    const options = selected === 'elevenlabs' ? voices?.elevenVoices ?? []
      : selected === 'openai' ? (voices?.openaiVoices ?? []).map(id => [id, id]) : [];
    const preset = (selected === 'elevenlabs' && bot ? voices?.botVoices?.[bot] : undefined)
      ?? (voices?.provider === selected ? voices.voice : '');
    voice.replaceChildren(new Option(selected === 'system' ? 'Anna' : preset
      ? tr('Vorgabe · ', 'Preset · ') + (options.find(([id]) => id === preset)?.[1] ?? tr('hinterlegte Stimme', 'stored voice'))
      : tr('Standardstimme', 'Default voice'), ''));
    for (const [id, name] of options) voice.add(new Option(name, id));
    voice.value = load(voiceKey()) ?? '';
    if (voice.selectedIndex < 0) voice.value = '';
    voice.disabled = !options.length;
    status.textContent = '';
  }
  button.onclick = async () => {
    if (!section.hidden) { close(); return; }
    section.hidden = false;
    button.setAttribute('aria-expanded','true');
    display();
    const id = ++request;
    if (!voices) status.textContent = tr('Stimmen werden geladen …', 'Loading voices …');
    try {
      const response = await fetch('/api/tts/settings');
      if (!response.ok) throw new Error();
      const settings = await response.json() as Voices;
      if (id === request) { voices = settings; display(); }
    } catch { if (id === request) status.textContent = tr('Stimmenliste konnte nicht geladen werden.', 'Could not load the list of voices.'); }
  };
  engine.onchange = () => { save('mind-universe-tts-provider', engine.value); display(); };
  voice.onchange = () => { save(voiceKey(), voice.value); };
  level.onchange = () => { save(sensitivityKey(), level.value); };
  close();
  return {
    close,
    addField(name: string, field: HTMLInputElement | HTMLSelectElement) {
      addField(name, field); section.append(status);
    },
    openChannel(botId: string | null) {
      bot = botId;
      const saved = load(sensitivityKey()) as Sensitivity;
      level.value = sensitivities.includes(saved) ? saved : 'normal';
    },
    sensitivity: () => level.value as Sensitivity,
    enabled: () => enabled.checked,
    output: () => ({provider:provider(), voice:load(voiceKey()) || undefined}),
  };
}
