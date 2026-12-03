// Read-only access of the Mind voice to the owner's files, limited to approved folders.
// Never writes. Secret files are blocked even inside approved folders. Writing/running goes through a Claude Code bot (mind_task).
import { readdirSync, readFileSync, realpathSync, statSync, existsSync } from 'node:fs';
import { join, resolve, sep, extname, basename } from 'node:path';
import { homedir } from 'node:os';
import { execFile } from 'node:child_process';

const HOME = homedir();
export const DEFAULT_DIRS = ['~/Documents', '~/Desktop', '~/Downloads'];
const expand = (p: string) => resolve(p.replace(/^~(?=$|\/)/, HOME));
const SECRET = /(^|\/)(\.env(\..*)?|\.ssh|\.gnupg|\.aws|\.netrc|\.npmrc|\.pypirc|id_[a-z0-9]+|.*\.(pem|key|p12|pfx|keychain(-db)?|kdbx)|secrets?\.json|credentials(\.json)?|token(s)?\.json|.*\.sqlite-wal)$/i;
const SKIP_DIRS = new Set(['node_modules', '.git', '.venv', 'venv', '__pycache__', 'dist', '.next', 'Library', '.Trash', '.cache']);

export function allowedRoots(dirs: string[] = DEFAULT_DIRS): string[] {
  return dirs.map(expand).filter(existsSync).map((d) => { try { return realpathSync(d); } catch { return d; } });
}
/** Resolves a path and checks it lies inside an approved folder and is not a secret. */
function check(p: string, roots: string[]): string {
  const full = expand(p.startsWith('/') || p.startsWith('~') ? p : join(roots[0] ?? HOME, p));
  let real: string; try { real = realpathSync(full); } catch { throw new Error(`gibt es nicht: ${p}`); }
  if (!roots.some((r) => real === r || real.startsWith(r + sep))) throw new Error(`außerhalb der freigegebenen Ordner (${roots.map((r) => r.replace(HOME, '~')).join(', ')})`);
  if (SECRET.test(real.slice(HOME.length)) || real.split(sep).some((x) => SECRET.test(x))) throw new Error('geschützte Datei (Schlüssel/Geheimnisse) – kein Zugriff');
  return real;
}
const short = (p: string) => p.replace(HOME, '~');

export function listDir(p: string, roots: string[]): string {
  const d = check(p, roots);
  if (!statSync(d).isDirectory()) throw new Error('kein Ordner');
  const items = readdirSync(d, { withFileTypes: true }).filter((e) => !e.name.startsWith('.') && !SECRET.test(e.name)).slice(0, 300);
  return `${short(d)}:\n${items.map((e) => { let size = ''; try { if (e.isFile()) size = ` (${Math.round(statSync(join(d, e.name)).size / 1024)} KB)`; } catch { /* */ } return `${e.isDirectory() ? '📁' : '·'} ${e.name}${size}`; }).join('\n') || '(leer)'}`;
}

const TEXT = /\.(md|txt|csv|tsv|json|ya?ml|toml|ini|log|py|ts|tsx|js|jsx|mjs|html?|css|sql|sh|zsh|pine|mq[45]|xml|svg|tex|rtf|swift|go|rs|java|kt|rb|php|c|h|cpp|ipynb)$/i;
const IMG = /\.(png|jpe?g|gif|webp)$/i;
const run = (cmd: string, args: string[]) => new Promise<string>((res, rej) => execFile(cmd, args, { timeout: 20000, maxBuffer: 1 << 24 }, (e, out) => (e ? rej(e) : res(out))));

export type FileRead = { text: string; image?: { data: string; media: string } };
export async function readFile(p: string, roots: string[], from = 0, max = 60000): Promise<FileRead> {
  const f = check(p, roots);
  const st = statSync(f);
  if (st.isDirectory()) return { text: listDir(p, roots) };
  const ext = extname(f).toLowerCase();
  if (IMG.test(ext)) {
    if (st.size > 4_500_000) return { text: `${short(f)}: Bild zu groß (${Math.round(st.size / 1e6)} MB).` };
    return { text: `${short(f)} (Bild)`, image: { data: readFileSync(f).toString('base64'), media: ext === '.png' ? 'image/png' : ext === '.gif' ? 'image/gif' : ext === '.webp' ? 'image/webp' : 'image/jpeg' } };
  }
  let text = '';
  if (ext === '.pdf') text = await run('/usr/bin/mdls', ['-raw', '-name', 'kMDItemTextContent', f]).catch(() => '');
  else if (/\.(docx?|pages|odt|rtfd)$/i.test(ext)) text = await run('/usr/bin/textutil', ['-convert', 'txt', '-stdout', f]).catch(() => '');
  else if (TEXT.test(ext) || st.size < 200_000) { const b = readFileSync(f); text = b.includes(0) ? '' : b.toString('utf8'); }
  if (!text || text === '(null)') return { text: `${short(f)}: kein lesbarer Text (${ext || 'ohne Endung'}, ${Math.round(st.size / 1024)} KB).` };
  const part = text.slice(from, from + max);
  return { text: `${short(f)} – Zeichen ${from}–${from + part.length} von ${text.length}:\n${part}${from + part.length < text.length ? `\n… (weiter mit from=${from + part.length})` : ''}` };
}

/** Find files by name (Spotlight, limited to the approved folders) or by content words. */
export async function findFiles(query: string, roots: string[], content = false): Promise<string> {
  const q = query.replace(/["\\]/g, '').slice(0, 120);
  const hits = new Set<string>();
  for (const r of roots) {
    const args = content ? ['-onlyin', r, q] : ['-onlyin', r, '-name', q];
    const out = await run('/usr/bin/mdfind', args).catch(() => '');
    for (const line of out.split('\n')) {
      if (!line || line.split(sep).some((x) => SKIP_DIRS.has(x) || x.startsWith('.')) || SECRET.test(basename(line))) continue;
      hits.add(line); if (hits.size >= 60) break;
    }
  }
  return hits.size ? [...hits].map(short).join('\n') : `Nichts gefunden für „${q}“ in ${roots.map(short).join(', ')}.`;
}
