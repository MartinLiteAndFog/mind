// Mind server: local API and connector. Used by the Vite dev server (vite.config.ts) and the standalone server (standalone.ts).
// Die Routen stehen je Modul in routes/*.ts; hier nur Connector/MCP-Vorspann, Verteiler und Schluss-Antwort.
import { OWNER_ID, OWNER_ALIASES } from '../core/i18n.ts';
import { migrateOwner } from '../core/io.ts';
import { join } from 'node:path';
import type { IncomingMessage, ServerResponse } from 'node:http';
import { existsSync, renameSync } from 'node:fs';
import { readState, writeState } from './store.ts';
import { startNightly } from './cleanup.ts';
import { startHub } from './hub.ts';
import { NODES_DIR, setApiBase, ensureBin, ensureTestBot, restoreInbox, mutate, startRun, listNodeFiles, hiddenFor, addMessage, dgCommand, readNodeFile, nodeFilePath } from './bots.ts';
import { setHubHost } from './hub-host.ts';
import { handleMcp, connectorToken, tunnelStatus, startTunnel } from './mcp.ts';
import { body, send, t, setServerPort } from './routes/http.ts';
import * as nachrichten from './routes/nachrichten.ts';
import * as kontakte from './routes/kontakte.ts';
import * as bots from './routes/bots.ts';
import * as kern from './routes/kern.ts';
import * as forschung from './routes/forschung.ts';
import * as verbrauch from './routes/verbrauch.ts';
import * as aufraeumen from './routes/aufraeumen.ts';
import * as teilen from './routes/teilen.ts';
import * as sprache from './routes/sprache.ts';

const LOCAL_HOSTS = /^(127\.0\.0\.1|localhost|\[::1\])(:\d+)?$/;

export const handler = async (req: IncomingMessage, res: ServerResponse, next: () => void) => {
  const url = new URL(req.url ?? '/', 'http://local');
  // From outside (tunnel) only the connector with its secret key is reachable.
  const external = !LOCAL_HOSTS.test(String(req.headers.host ?? '')) || !!req.headers['cf-ray'];
  const mcpPath = `/mcp/${connectorToken()}`;
  if (external) console.log(`[connector] ${new Date().toISOString().slice(11, 19)} ${req.method} ${url.pathname === mcpPath ? 'mcp' : url.pathname.slice(0, 40)} ${url.pathname === mcpPath ? 'ok' : t('403 (falscher Pfad/Schlüssel)', '403 (wrong path/key)')}`);
  if (external && url.pathname !== mcpPath) return send(res, 403, { error: t('nicht erlaubt', 'not allowed') });
  if (url.pathname === mcpPath) {
    if (req.method === 'GET') { res.statusCode = 405; res.setHeader('Allow', 'POST'); return res.end(); }
    if (req.method === 'DELETE') { res.statusCode = 200; return res.end(); }
    if (req.method !== 'POST') { res.statusCode = 405; return res.end(); }
    let msg: unknown;
    try { msg = JSON.parse((await body(req)).toString('utf8')); } catch { return send(res, 400, { jsonrpc: '2.0', id: null, error: { code: -32700, message: 'Parse error' } }); }
    const out = await handleMcp(msg);
    if (!out) { res.statusCode = 202; return res.end(); }
    return send(res, 200, out);
  }
  if (!url.pathname.startsWith('/api/')) return next();
  try {
    for (const m of [nachrichten, kontakte, bots, kern, forschung, verbrauch, aufraeumen, teilen, sprache]) if (await m.handle(req, res, url)) return;
    return send(res, 404, { error: t('unbekannter Endpunkt', 'unknown endpoint') });
  } catch (e) {
    return send(res, 500, { error: String(e) });
  }
};

/** Once: switch the old root id (e.g. the owner's first name) in the stored state and the folder name to OWNER_ID. */
function migrateStoredOwner() {
  const raw = readState();
  if (!raw || !migrateOwner(raw)) return;
  const root = raw.nodes.find((n: { id: string }) => n.id === OWNER_ID);
  if (root?.agentProfile?.session) root.agentProfile.session = null; // the Claude session was tied to the old folder
  for (const old of OWNER_ALIASES) {
    const from = join(NODES_DIR, old), to = join(NODES_DIR, OWNER_ID);
    if (existsSync(from) && !existsSync(to)) renameSync(from, to);
  }
  writeState(raw, null);
  console.log('[mind] owner id migrated');
}

// The hub does not import the bot engine; it gets it here, before anything can call it.
setHubHost({ mutate, startRun, listNodeFiles, hiddenFor, addMessage, dgCommand, readNodeFile, nodeFilePath });

export const isLocalHost = (host: unknown) => LOCAL_HOSTS.test(String(host ?? ''));
/** After start: set the API address for the bots, restore tunnel and queues. */
export function onListening(port: number) {
  migrateStoredOwner();
  startHub();
  startNightly();
  setApiBase(`http://127.0.0.1:${port}`); setServerPort(port);
  if (tunnelStatus().enabled) startTunnel(port);
  ensureBin(); ensureTestBot(); restoreInbox();
}
