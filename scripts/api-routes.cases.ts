// Fälle für die Kennlinie der API-Routen (siehe api-routes.test.ts).
export type Fall = { name?: string; method: string; path: string; host?: string; headers?: Record<string, string>; body?: string };

/** Alle Methode/Pfad-Paare aus src/server/api.ts. `*` = jede Methode, Pfad mit `/` am Ende = startsWith. */
export const ROUTEN: Array<[method: string, path: string]> = [
  ['*', '/api/playlist'], ['*', '/api/playlist/media'],
  ['POST', '/api/contact-note/analyze'], ['POST', '/api/skill-spectrum'], ['POST', '/api/hub/owner-web'],
  ['*', '/api/whatsapp/preview/'], ['*', '/api/messages/events'], ['*', '/api/email/preview'],
  ['*', '/api/email/unread'], ['*', '/api/whatsapp/unread'], ['*', '/api/health'], ['*', '/api/legatio/reader-mode'],
  ['GET', '/api/governance/research-arena'], ['POST', '/api/governance/research-arena'],
  ['GET', '/api/governance/bureaucracy'], ['GET', '/api/governance/tournament'],
  ['GET', '/api/usage/24h'], ['GET', '/api/usage'], ['GET', '/api/usage/reconcile'],
  ['GET', '/api/usage/billing'], ['POST', '/api/usage/billing'],
  ['GET', '/api/state'], ['PUT', '/api/state'], ['POST', '/api/files'], ['GET', '/api/file'],
  ['POST', '/api/agent/tasks/'], ['GET', '/api/agent/reports'], ['*', '/api/rev'], ['POST', '/api/bot/run'],
  ['GET', '/api/cleanup'], ['POST', '/api/cleanup/undo'], ['POST', '/api/cleanup/start'], ['POST', '/api/cleanup/apply'],
  ['POST', '/api/network-share'],
  ['GET', '/api/hub'], ['GET', '/api/hub/contacts'], ['POST', '/api/hub/sync'], ['POST', '/api/hub/write'],
  ['GET', '/api/hub/file'], ['PUT', '/api/hub/file'], ['PUT', '/api/hub'],
  ['GET', '/api/connector'], ['PUT', '/api/connector'],
  ['GET', '/api/claude/settings'], ['PUT', '/api/claude/settings'], ['POST', '/api/claude/ui-result'], ['POST', '/api/claude/chat'],
  ['POST', '/api/stt'], ['GET', '/api/tts/settings'], ['PUT', '/api/tts/settings'], ['POST', '/api/tts'],
  ['*', '/api/research'], ['*', '/api/why'], ['*', '/api/node-files'], ['*', '/api/node-raw'],
  ['POST', '/api/audienz'], ['*', '/api/node-file'], ['POST', '/api/chat/discard'], ['*', '/api/chat/pending'],
  ['POST', '/api/open'], ['POST', '/api/bot/update'], ['POST', '/api/bot/new-section'], ['POST', '/api/bot/cancel'], ['*', '/api/bot/runs'],
  ['POST', '/api/ok'], ['POST', '/api/ok-fill'], ['POST', '/api/blockers/refresh'], ['GET', '/api/legatio/results'],
  ['GET', '/api/ping'], ['POST', '/api/ping'], ['GET', '/api/auto'], ['PUT', '/api/auto'],
  ['POST', '/api/active'], ['POST', '/api/dg'],
];

/**
 * Nur GET-Routen, die keine Prozesse oder das Netz starten und nur DATA_DIR (Temp) lesen.
 * Bewusst weggelassen (fassen beim Import/Aufruf das Home-Verzeichnis, Netz oder Prozesse an):
 * /api/email/unread, /api/whatsapp/unread (lesen ~/.mind-gmail, ~/.mind-whatsapp), /api/claude/settings (sucht Whisper in ~),
 * /api/tts/settings (kann ElevenLabs im Netz abfragen), /api/research (Ledger/Transport unklar), /api/usage/reconcile (Netz),
 * /api/hub/contacts und /api/hub/file (Netz), /api/messages/events (offener SSE-Strom), /api/playlist (unklar), alle POST/PUT.
 */
export const SICHER: Array<[method: string, path: string]> = [
  ['GET', '/api/health'], ['GET', '/api/rev'], ['GET', '/api/state'], ['GET', '/api/agent/reports'],
  ['GET', '/api/usage/24h'], ['GET', '/api/usage'], ['GET', '/api/usage/billing'],
  ['GET', '/api/governance/bureaucracy'], ['GET', '/api/governance/tournament'], ['GET', '/api/governance/research-arena'],
  ['GET', '/api/cleanup'], ['GET', '/api/hub'], ['GET', '/api/connector'], ['GET', '/api/legatio/reader-mode'],
  ['GET', '/api/bot/runs'], ['GET', '/api/chat/pending'], ['GET', '/api/auto'], ['GET', '/api/ping'],
  ['GET', '/api/legatio/results'], ['GET', '/api/node-files?id=nichtda'],
];

export const SONDER: Fall[] = [
  { name: 'GET /api/unbekannt', method: 'GET', path: '/api/unbekannt' },
  { name: 'fallthrough DELETE /api/state', method: 'DELETE', path: '/api/state' },
  { name: 'fallthrough DELETE /api/hub', method: 'DELETE', path: '/api/hub' },
  { name: 'nicht-api GET /nicht-api (next)', method: 'GET', path: '/nicht-api' },
  { name: 'extern Host evil.example (403)', method: 'GET', path: '/api/health', host: 'evil.example' },
  { name: 'extern cf-ray (403)', method: 'GET', path: '/api/health', headers: { 'cf-ray': 'x' } },
  { name: 'ungültiges JSON POST /api/cleanup/apply (catch)', method: 'POST', path: '/api/cleanup/apply', body: '{' },
];
