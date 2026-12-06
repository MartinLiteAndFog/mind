// Language of the universe: the same switch as in the 2D map (state.lang, see src/core/i18n.ts), German or English.
// entry.ts reads the state before the universe is built and calls applyStateLang, so every text built at start-up is
// already in the right language. The last known language is kept in the browser, so modules that are also used by
// other views (universe-gpu) start in it before any state arrives.
import { getLang, isOwnerId, setLang, setOwner } from '../core/i18n.ts';
import { voxName, voxText, type VoxChoice } from '../core/vox-names.ts';

const KEY = 'mind-lang';
try { const l = localStorage.getItem(KEY); if (l === 'de' || l === 'en') setLang(l); } catch { /* no browser storage */ }

type StateLike = { lang?: 'de' | 'en'; nodes?: { id: string; title: string }[]; edges?: { from: string; to: string; primary?: boolean }[] };

/** Take language and owner name from a loaded state (like the map does after every load). */
export function applyStateLang(s: StateLike) {
  setLang(s.lang);
  // the root node (no primary edge leads to it), as in the map; the owner id as fallback
  const owner = s.nodes?.find((n) => !(s.edges ?? []).some((e) => e.primary && e.to === n.id)) ?? s.nodes?.find((n) => isOwnerId(n.id));
  setOwner(owner?.title);
  try { localStorage.setItem(KEY, getLang()); } catch { /* no browser storage */ }
  if (typeof document !== 'undefined') document.documentElement.lang = getLang();
}

/** The state entry.ts already fetched, handed once to the universe so it is not loaded twice at start. */
let prefetched: unknown = null;
export function keepPrefetched(s: unknown) { prefetched = s; }
export function takePrefetched(): unknown { const s = prefetched; prefetched = null; return s; }

/** Locale for dates and numbers. */
export const locale = () => (getLang() === 'de' ? 'de-DE' : 'en-US');

/** Vox modes: German keeps Census / Edictum / Legatio (and the owner's vocabulary choice), English says Think / Act / Find. */
const EN_MODES: Record<VoxChoice, string> = { census: 'Think', edictum: 'Act', legatio: 'Find' };
export const modeName = (c: VoxChoice) => (getLang() === 'de' ? voxName(c) : EN_MODES[c]);
/** German text through voxText (as before), or the English text as written (it already says Think / Act / Find). */
export const vt = (de: string, en: string) => (getLang() === 'de' ? voxText(de) : en);
