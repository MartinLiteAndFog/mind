// Avatar choice only: Herr/Frau in the title decide, otherwise a fixed hash of the id.
const F = new Set();
const AMBIG = new Set();
const SKIP = new Set(['dr.', 'prof.', 'dr', 'prof', 'herr', 'frau', 'mr.', 'mrs.', 'ms.']);

export function hash(s) { let h = 2166136261; for (const c of String(s)) h = Math.imul(h ^ c.codePointAt(0), 16777619); return h >>> 0; }

export function genderOf(title) {
  const toks = String(title || '').trim().toLowerCase().split(/\s+/);
  if (toks[0] === 'herr' || toks[0] === 'mr.') return 'm';
  if (toks[0] === 'frau' || toks[0] === 'mrs.' || toks[0] === 'ms.') return 'f';
  const first = toks.find(t => !SKIP.has(t) && !/^[a-zà-ž]\.$/i.test(t));
  if (!first) return null;
  if (F.has(first)) return 'f';
  if (AMBIG.has(first)) return null;
  return null;
}
