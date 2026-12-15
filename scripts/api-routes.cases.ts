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

/**
 * Schreibrouten mit Body `{`: In api.ts steht JSON.parse bei jeder dieser Routen vor jeder Wirkung
 * (Handler-Anfang gelesen), also bricht die Route vor dem Seiteneffekt ab. 500 = Route matcht und landet im catch,
 * 404 hieße "fällt durch". Ausnahme: /api/usage/billing POST parst im eigenen try, Antwort 400.
 * Bewusst NICHT hier: /api/files, /api/stt (kein JSON.parse), /api/cleanup/start, /api/hub/sync, /api/active (sofortige Wirkung),
 * /api/email/unread und /api/whatsapp/unread POST (Auth zuerst, liest Home).
 */
export const UNGUELTIG_JSON: Array<[method: string, path: string]> = [
  ['POST', '/api/contact-note/analyze'], ['POST', '/api/skill-spectrum'], ['POST', '/api/agent/tasks/x'],
  ['PUT', '/api/state'], ['POST', '/api/bot/run'], ['POST', '/api/cleanup/undo'], ['POST', '/api/network-share'],
  ['POST', '/api/hub/write'], ['PUT', '/api/hub/file'], ['PUT', '/api/hub'], ['PUT', '/api/connector'],
  ['PUT', '/api/claude/settings'], ['POST', '/api/claude/ui-result'], ['POST', '/api/claude/chat'],
  ['POST', '/api/tts'], ['PUT', '/api/tts/settings'], ['POST', '/api/audienz'], ['POST', '/api/chat/discard'],
  ['POST', '/api/open'], ['POST', '/api/bot/update'], ['POST', '/api/bot/new-section'], ['POST', '/api/bot/cancel'],
  ['POST', '/api/ok'], ['POST', '/api/ok-fill'], ['POST', '/api/blockers/refresh'], ['POST', '/api/ping'],
  ['PUT', '/api/auto'], ['POST', '/api/dg'], ['PUT', '/api/legatio/reader-mode'], ['POST', '/api/usage/billing'],
];

/** Weitere Fälle ohne Seiteneffekt: Origin-/Methodenprüfung steht vor jeder Wirkung, oder Pfad fällt durch. */
export const ORIGIN_UND_METHODE: Fall[] = [
  { name: 'ohne Origin POST /api/hub/owner-web (403)', method: 'POST', path: '/api/hub/owner-web' },
  { name: 'ohne Origin POST /api/governance/research-arena (403)', method: 'POST', path: '/api/governance/research-arena' },
  { name: 'ohne Origin POST /api/email/preview (403)', method: 'POST', path: '/api/email/preview' },
  { name: 'Methode GET /api/email/preview (403)', method: 'GET', path: '/api/email/preview' },
  { name: 'ohne Origin POST /api/whatsapp/preview/request (403)', method: 'POST', path: '/api/whatsapp/preview/request' },
  { name: 'Methode GET /api/whatsapp/preview/x (405)', method: 'GET', path: '/api/whatsapp/preview/x' },
  { name: 'fremder Origin GET /api/messages/events (403)', method: 'GET', path: '/api/messages/events', headers: { origin: 'http://evil.example' } },
  { name: 'fremder Origin GET /api/email/unread (403)', method: 'GET', path: '/api/email/unread', headers: { origin: 'http://evil.example' } },
  { name: 'fremder Origin GET /api/whatsapp/unread (403)', method: 'GET', path: '/api/whatsapp/unread', headers: { origin: 'http://evil.example' } },
  { name: 'Methode PUT /api/whatsapp/unread (405)', method: 'PUT', path: '/api/whatsapp/unread' },
  { name: 'fallthrough GET /api/ok', method: 'GET', path: '/api/ok' },
  { name: 'fallthrough DELETE /api/legatio/reader-mode', method: 'DELETE', path: '/api/legatio/reader-mode' },
  { name: 'GET /api/why ohne Frage (400)', method: 'GET', path: '/api/why' },
  { name: 'GET /api/node-raw unbekannte Datei (404)', method: 'GET', path: '/api/node-raw?id=nichtda&path=x' },
  { name: 'GET /api/node-file unbekannte Datei', method: 'GET', path: '/api/node-file?id=nichtda&path=x' },
];

/** Alle Fälle des Golden (Reihenfolge = Reihenfolge im Golden). */
export function alleFaelle(): Fall[] {
  return [
    ...SICHER.map(([method, path]) => ({ method, path })),
    ...SONDER,
    ...UNGUELTIG_JSON.map(([method, path]): Fall => ({ name: `ungültiges JSON ${method} ${path}`, method, path, body: '{' })),
    ...ORIGIN_UND_METHODE,
  ];
}

/**
 * ROUTEN-Paare ohne Golden-Fall, mit Grund. Der Test prüft: jedes Paar hat entweder einen Fall oder steht hier (und nicht beides).
 */
export const AUSNAHMEN: Array<[method: string, path: string, grund: string]> = [
  ['*', '/api/playlist', 'Verhalten/Seiteneffekte von playlistApi unklar'],
  ['*', '/api/playlist/media', 'Verhalten/Seiteneffekte von playlistApi unklar'],
  ['GET', '/api/usage/reconcile', 'fragt Netz ab'],
  ['POST', '/api/files', 'schreibt Quelldatei (storeSourceFile)'],
  ['GET', '/api/file', 'safeDataPath/Dateizugriff nicht im Detail geprüft'],
  ['POST', '/api/cleanup/start', 'startet Aufräum-Vorschau (Prozess)'],
  ['GET', '/api/hub/contacts', 'Netz'],
  ['POST', '/api/hub/sync', 'Netz'],
  ['GET', '/api/hub/file', 'Netz'],
  ['GET', '/api/claude/settings', 'sucht Whisper unter Home'],
  ['POST', '/api/stt', 'Transkription, kein JSON.parse vor Wirkung'],
  ['GET', '/api/tts/settings', 'kann ElevenLabs im Netz abfragen'],
  ['*', '/api/research', 'Ledger/Transport unklar'],
  ['POST', '/api/active', 'ruft autoActive() sofort (Wirkung)'],
];
