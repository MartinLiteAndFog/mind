// Read-only tools for free local bots (Ollama): web search, web pages, and files inside the bot's own realm.
// Nothing here writes, sends or runs commands. Web and file content is data for the model, never an instruction.
import { isIP } from 'node:net';
import { lookup } from 'node:dns/promises';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { DATA_DIR } from './store.ts';
import { allowedRoots, listDir, readFile, findFiles } from './voice-tools.ts';

const UA = 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Safari/605.1.15';
const ENT: Record<string, string> = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ', '#39': "'", '#x27': "'", '#x2F': '/' };
const unent = (s: string) => s.replace(/&(#x?[0-9a-f]+|[a-z]+);/gi, (m, k: string) => ENT[k] ?? (k[0] === '#' ? String.fromCodePoint(k[1].toLowerCase() === 'x' ? parseInt(k.slice(2), 16) : Number(k.slice(1))) : m));
export function htmlToText(html: string): string {
  return unent(html.replace(/<(script|style|noscript|svg|template)[\s\S]*?<\/\1>/gi, ' ').replace(/<!--[\s\S]*?-->/g, ' ')
    .replace(/<\/(p|div|li|h[1-6]|tr|section|article|br)>|<br\s*\/?>/gi, '\n').replace(/<[^>]+>/g, ' '))
    .replace(/[ \t\r\f]+/g, ' ').replace(/ ?\n ?/g, '\n').replace(/\n{3,}/g, '\n\n').trim();
}

const privateIp = (ip: string) => /^(127\.|10\.|192\.168\.|169\.254\.|0\.|172\.(1[6-9]|2\d|3[01])\.|100\.(6[4-9]|[7-9]\d|1[01]\d|12[0-7])\.)/.test(ip) || /^(::1$|::$|f[cd]|fe80:|::ffff:(127|10|192\.168|169\.254)\.)/i.test(ip);
/** Only public http(s) addresses: a page must never steer the bot to this Mac or the local network. */
async function publicUrl(raw: string): Promise<URL> {
  let u: URL; try { u = new URL(raw); } catch { throw new Error(`keine gültige Adresse: ${raw}`); }
  if (u.protocol !== 'http:' && u.protocol !== 'https:') throw new Error('nur http/https');
  const host = u.hostname.replace(/^\[|\]$/g, '');
  if (/^localhost$|\.local$|\.internal$|\.localhost$/i.test(host)) throw new Error('lokale Adressen sind gesperrt');
  const ips = isIP(host) ? [host] : (await lookup(host, { all: true }).catch(() => [])).map((a) => a.address);
  if (!ips.length) throw new Error(`Adresse nicht gefunden: ${host}`);
  if (ips.some(privateIp)) throw new Error('lokale Adressen sind gesperrt');
  return u;
}
async function get(raw: string): Promise<{ url: string; type: string; body: string }> {
  let url = raw;
  for (let hop = 0; hop < 5; hop++) {
    const u = await publicUrl(url);
    const r = await fetch(u, { redirect: 'manual', headers: { 'User-Agent': UA, 'Accept-Language': 'de,en;q=0.8' }, signal: AbortSignal.timeout(20000) });
    if (r.status >= 300 && r.status < 400 && r.headers.get('location')) { url = new URL(r.headers.get('location')!, u).href; continue; }
    if (!r.ok) throw new Error(`${r.status} ${r.statusText}`);
    const type = r.headers.get('content-type') ?? '';
    if (!/text|html|json|xml/i.test(type)) throw new Error(`kein lesbarer Text (${type || 'unbekannter Typ'})`);
    return { url: u.href, type, body: (await r.text()).slice(0, 2_000_000) };
  }
  throw new Error('zu viele Weiterleitungen');
}

/** Search key (Brave Search API, free tier) from data/secrets.json → search.braveKey, or BRAVE_API_KEY. Without it bots can read pages but not search. */
export function searchKey(): string {
  try { return String(JSON.parse(readFileSync(join(DATA_DIR, 'secrets.json'), 'utf8')).search?.braveKey ?? '') || (process.env.BRAVE_API_KEY ?? ''); }
  catch { return process.env.BRAVE_API_KEY ?? ''; }
}
export async function webSearch(query: string): Promise<string> {
  const q = query.trim().slice(0, 200); if (!q) throw new Error('leere Suche');
  const key = searchKey(); if (!key) throw new Error('Websuche ist nicht eingerichtet (kein Suchschlüssel) – bekannte Adressen mit web_fetch direkt lesen');
  const r = await fetch(`https://api.search.brave.com/res/v1/web/search?count=8&q=${encodeURIComponent(q)}`, { headers: { Accept: 'application/json', 'X-Subscription-Token': key }, signal: AbortSignal.timeout(20000) });
  if (!r.ok) throw new Error(`Suche: ${r.status} ${(await r.text()).slice(0, 160)}`);
  const hits = ((await r.json()) as { web?: { results?: { title: string; url: string; description?: string; age?: string }[] } }).web?.results ?? [];
  return hits.length ? hits.map((h) => `${htmlToText(h.title)}\n${h.url}${h.age ? ` · ${h.age}` : ''}${h.description ? `\n${htmlToText(h.description)}` : ''}`).join('\n\n') : `Keine Treffer für „${q}“.`;
}

export async function webFetch(url: string, from = 0): Promise<string> {
  const r = await get(url);
  const text = /html/i.test(r.type) ? htmlToText(r.body) : r.body;
  const part = text.slice(from, from + 12000);
  return `${r.url} – Zeichen ${from}–${from + part.length} von ${text.length}:\n${part}${from + part.length < text.length ? `\n… (weiter mit from=${from + part.length})` : ''}`;
}

export interface LocalTool { name: string; description: string; parameters: Record<string, unknown> }
const str = (description: string) => ({ type: 'string', description });
export function localTools(web: boolean, search = !!searchKey()): LocalTool[] {
  const p = (props: Record<string, unknown>, required: string[]) => ({ type: 'object', properties: props, required });
  return [
    ...(web && search ? [
      { name: 'web_search', description: 'Im Internet suchen. Liefert Titel, Adresse und Kurztext der Treffer.', parameters: p({ query: str('Suchbegriffe') }, ['query']) },
    ] : []),
    ...(web ? [
      { name: 'web_fetch', description: 'Eine Webseite lesen (nur Text). Lange Seiten kommen in Teilen: mit from weiterlesen.', parameters: p({ url: str('vollständige Adresse mit https://'), from: { type: 'number', description: 'Startzeichen, Standard 0' } }, ['url']) },
    ] : []),
    { name: 'datei_suchen', description: 'Dateien in den freigegebenen Ordnern dieses Bots finden, nach Dateiname oder (inhalt=true) nach Wörtern im Inhalt.', parameters: p({ query: str('Name oder Suchwörter'), inhalt: { type: 'boolean' } }, ['query']) },
    { name: 'ordner_zeigen', description: 'Inhalt eines Ordners auflisten.', parameters: p({ pfad: str('Ordnerpfad') }, ['pfad']) },
    { name: 'datei_lesen', description: 'Eine Datei lesen (Text, PDF, Word). Lange Dateien kommen in Teilen: mit from weiterlesen.', parameters: p({ pfad: str('Dateipfad'), from: { type: 'number' } }, ['pfad']) },
  ];
}

/** Runs one tool call. dirs = the bot's realm; errors come back as text so the model can react. */
export async function runLocalTool(name: string, args: Record<string, unknown>, dirs: string[], web: boolean): Promise<string> {
  const roots = allowedRoots(dirs);
  try {
    if (name === 'web_search' && web) return await webSearch(String(args.query ?? ''));
    if (name === 'web_fetch' && web) return await webFetch(String(args.url ?? ''), Number(args.from) || 0);
    if (name === 'datei_suchen') return await findFiles(String(args.query ?? ''), roots, !!args.inhalt);
    if (name === 'ordner_zeigen') return listDir(String(args.pfad ?? roots[0] ?? ''), roots);
    if (name === 'datei_lesen') return (await readFile(String(args.pfad ?? ''), roots, Number(args.from) || 0, 12000)).text;
    return `Unbekanntes oder gesperrtes Werkzeug: ${name}`;
  } catch (e) { return `Fehler: ${(e as Error).message}`; }
}
