// Positivlisten für Änderungen, die ein Partner über einen geteilten Ast schicken darf.
// Reine Prüffunktionen ohne Netz und ohne Dateizugriff – deshalb in scripts/selftest.ts testbar.
import { tr } from '../core/i18n.ts';
import { nodeById, descendants } from '../core/graph.ts';
import type { GraphState } from '../core/model.ts';

/** Befehle, die ein Partner im geteilten Ast ausführen darf. Positivliste, keine Sperrliste. */
export const WRITE_CMDS = ['set-summary', 'add-open', 'close-open', 'set-todos', 'decide', 'note', 'add-child', 'set-title'] as const;

/** Dateiendungen, die ein Partner schreiben darf. */
export const TEXT_EXT = ['.md', '.csv', '.txt'] as const;

/** Dateien, die niemals vom Partner berührt werden dürfen: die Laufzeiten lesen sie als Gedächtnis des Bots,
 *  wer sie schreibt, steuert den Bot des Eigentümers. Deshalb nicht nur CLAUDE.md, sondern jede Fassung
 *  davon – CLAUDE.local.md, CLAUDE.<irgendwas>.md, dasselbe für AGENTS. */
const AGENT_FILE = /^(claude|agents)(\.|$)/i;

/** Obergrenze für Dateiinhalte vom Partner (der Hub deckelt Posttexte bei 50 000 Zeichen). */
export const MAX_FILE_BYTES = 32 * 1024;

/** Obergrenze für die Nutzlast einer Änderung – derselbe Deckel, den der Hub auf Posttexte legt. */
export const MAX_ARGS_CHARS = 50_000;

/** Lesebefehle, die ein Botlauf im Auftrag eines Partners immer ausführen darf. */
const READ_CMDS = ['show', 'tree', 'bots', 'oks', 'cockpit', 'search', 'decisions', 'messages', 'files', 'read'] as const;

/** Fehlertext, wenn die Nutzlast einer Änderung zu groß ist – sonst null. */
export function checkWriteArgs(args: string[]): string | null {
  const n = args.reduce((a, x) => a + x.length, 0);
  return n > MAX_ARGS_CHARS
    ? tr(`Zu lang – höchstens ${MAX_ARGS_CHARS} Zeichen.`, `Too long – at most ${MAX_ARGS_CHARS} characters.`)
    : null;
}

/** Was ein Botlauf darf, der eine Frage eines Partners beantwortet: lesen und die Positivliste, sonst nichts.
 *  Ohne diese Schranke wäre die ganze Rechteverwaltung umgehbar, indem man den Bot bittet statt selbst zu schreiben. */
export function checkPartnerRunCmd(cmd: string): string | null {
  if ((READ_CMDS as readonly string[]).includes(cmd)) return null;
  return checkWriteCmd(cmd);
}

/** Darf diese Dateiänderung geschrieben werden? Fehlertext oder null.
 *  `currentHash` ist der SHA-256 der vorhandenen Datei, leer wenn es sie nicht gibt;
 *  `baseHash` der Stand, auf dem der Partner aufgesetzt hat. Stimmen sie nicht überein,
 *  hat sich die Datei inzwischen geändert und wird nicht überschrieben. */
export function checkFileWrite(o: { path: string; content: string; baseHash: string; currentHash: string }): string | null {
  const bad = checkFilePath(o.path);
  if (bad) return bad;
  if (Buffer.byteLength(o.content, 'utf8') > MAX_FILE_BYTES) {
    return tr(`Zu groß – höchstens ${Math.floor(MAX_FILE_BYTES / 1024)} KB.`, `Too large – at most ${Math.floor(MAX_FILE_BYTES / 1024)} KB.`);
  }
  if (o.currentHash && !o.baseHash) {
    return tr('Die Datei gibt es schon. Bitte neu laden und auf dem aktuellen Stand aufsetzen.',
      'The file already exists. Please reload and work from the current version.');
  }
  if (o.baseHash && !o.currentHash) {
    return tr('Die Datei gibt es nicht mehr.', 'The file no longer exists.');
  }
  if (o.baseHash !== o.currentHash) {
    return tr('Die Datei hat sich inzwischen geändert. Bitte neu laden.', 'The file has changed in the meantime. Please reload.');
  }
  return null;
}

/** Name, der im Logeintrag steht: die ausdrückliche Zuschreibung, sonst der Akteur.
 *  Die Rechteprüfung bleibt davon unberührt – sie hängt weiter am Akteur. */
export const logName = (actor: string, by?: string | null): string => (by && by.trim() ? by : actor);

/** Fehlertext, wenn der Befehl nicht erlaubt ist – sonst null. */
export function checkWriteCmd(cmd: string): string | null {
  if (!(WRITE_CMDS as readonly string[]).includes(cmd)) {
    return tr(`„${cmd}“ ist in einem geteilten Ast nicht erlaubt. Erlaubt: ${WRITE_CMDS.join(', ')}.`,
      `"${cmd}" is not allowed in a shared branch. Allowed: ${WRITE_CMDS.join(', ')}.`);
  }
  return null;
}

/** Darf dieser Partner diesen Befehl auf diesen Knoten anwenden? Fehlertext oder null.
 *  Rein: `hidden` wird hereingereicht, damit dieses Modul nicht von bots.ts abhängt (sonst Importkreis). */
export function checkPartnerTarget(o: {
  s: GraphState;
  rootId: string;
  nodeId: string;
  cmd: string;
  args: string[];
  expect?: string | null;
  /** Stand des Schnappschusses, gegen den die Änderung verfasst wurde. */
  at?: string | null;
  hidden: (id: string) => boolean;
}): string | null {
  const bad = checkWriteCmd(o.cmd) ?? checkWriteArgs(o.args);
  if (bad) return bad;

  const n = nodeById(o.s, o.nodeId);
  if (!n) return tr(`Den Knoten ${o.nodeId} gibt es nicht.`, `Node ${o.nodeId} does not exist.`);
  if (o.nodeId !== o.rootId && !descendants(o.s, o.rootId).includes(o.nodeId)) {
    return tr('Dieser Knoten gehört nicht zum geteilten Ast.', 'This node is not part of the shared branch.');
  }
  if (o.hidden(o.nodeId)) return tr('Dieser Knoten ist privat.', 'This node is private.');
  if (n.remote) return tr('Ein gespiegelter Knoten kann nicht geändert werden.', 'A mirrored node cannot be changed.');

  // Der Titel der Wurzel setzt auch den Namen der Freigabe am Hub – der bleibt beim Eigentümer.
  if (o.cmd === 'set-title' && o.nodeId === o.rootId) {
    return tr('Der Titel des geteilten Astes kann nur vom Eigentümer geändert werden.',
      'The title of the shared branch can only be changed by its owner.');
  }

  // Befehle, die ein ganzes Feld ersetzen, dürfen nicht gegen einen veralteten Schnappschuss laufen –
  // sonst verschwindet die Arbeit des Eigentümers kommentarlos. Ergänzende Befehle brauchen das nicht.
  const REPLACES = ['set-summary', 'set-todos', 'set-title'];
  if (REPLACES.includes(o.cmd)) {
    if (!o.at) return tr('Zu dieser Änderung fehlt der Stand, auf dem sie aufsetzt.', 'This change is missing the version it is based on.');
    const last = n.lastWorkedAt;
    if (last && Date.parse(last) > Date.parse(o.at)) {
      return tr('Der Knoten hat sich inzwischen geändert. Bitte neu laden.', 'The node has changed in the meantime. Please reload.');
    }
  }

  // Stellungsnummer: der Index zeigt auf eine Liste, die sich inzwischen verschoben haben kann.
  if (o.cmd === 'close-open') {
    const k = Number(o.args[0]) - 1;
    if (!(k >= 0 && k < n.openPoints.length)) {
      return tr(`Den Punkt ${o.args[0]} gibt es nicht (1–${n.openPoints.length}).`, `Point ${o.args[0]} does not exist (1–${n.openPoints.length}).`);
    }
    if (!o.expect) return tr('Zum Schließen eines Punktes fehlt sein Wortlaut.', 'Closing a point needs its wording.');
    if (n.openPoints[k] !== o.expect) {
      return tr(`Der Punkt hat sich inzwischen geändert („${n.openPoints[k]}“). Bitte neu laden.`,
        `The point has changed in the meantime ("${n.openPoints[k]}"). Please reload.`);
    }
  }
  return null;
}

/** Gemeinsame Pfadprüfung für Lesen und Schreiben: im Knotenordner, nichts Verstecktes, keine Bot-Gedächtnisdatei.
 *  Geprüft wird der Pfad, wie er kommt, ohne vorherige Normalisierung. */
function checkPathShape(rel: string): string | null {
  const no = (de: string, en: string) => tr(de, en);
  if (!rel || !rel.trim()) return no('Kein Dateiname angegeben.', 'No file name given.');
  if (rel.includes('\\')) return no('Rückwärtsschrägstriche sind nicht erlaubt.', 'Backslashes are not allowed.');
  if (rel.startsWith('/')) return no('Der Pfad muss im Ordner des Knotens liegen.', 'The path must lie inside the node folder.');
  if (rel.includes('\0')) return no('Ungültiger Pfad.', 'Invalid path.');

  const parts = rel.split('/');
  for (const p of parts) {
    if (!p) return no('Leeres Pfadstück.', 'Empty path segment.');
    if (p === '..' || p === '.') return no('Der Pfad muss im Ordner des Knotens liegen.', 'The path must lie inside the node folder.');
    if (p.startsWith('.')) return no('Versteckte Dateien und Ordner sind nicht erlaubt.', 'Hidden files and folders are not allowed.');
  }

  const base = parts[parts.length - 1];
  if (AGENT_FILE.test(base)) {
    return no(`${base} gehört zur Steuerung der Bots und ist nicht Teil des geteilten Astes.`,
      `${base} belongs to the bots' own control files and is not part of the shared branch.`);
  }
  return null;
}

/** Fehlertext, wenn der Pfad nicht gelesen werden darf – sonst null. Wie beim Schreiben, aber ohne Endungsvorgabe:
 *  readNodeFile lehnt Binärdateien ohnehin ab und kürzt bei 200 KB. */
export const checkReadPath = (rel: string): string | null => checkPathShape(rel);

/** Fehlertext, wenn der Pfad nicht geschrieben werden darf – sonst null. */
export function checkFilePath(rel: string): string | null {
  const bad = checkPathShape(rel);
  if (bad) return bad;
  const base = rel.split('/').pop()!.toLowerCase();
  if (!(TEXT_EXT as readonly string[]).some((e) => base.endsWith(e))) {
    return tr(`Nur Textdateien (${TEXT_EXT.join(', ')}).`, `Text files only (${TEXT_EXT.join(', ')}).`);
  }
  return null;
}
