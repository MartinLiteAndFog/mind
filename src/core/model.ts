// Data model of the quant decision graph (schema version 2).
//
// Sign convention: maxDrawdownPct is NEGATIVE (e.g. -46.3 = 46.3 % below the high).
// Field names are unambiguous: periodStart/periodEnd are dates, finalWealthEur is final wealth.
import { OWNER, tr } from './i18n.ts';

export const SCHEMA = 'quant-decision-graph';
export const SCHEMA_VERSION = 2;

export type ISO = string;

export interface ConceptPlan {
  approach: string;
  rationale: string;
  milestones: { id: string; title: string; outcome: string; role: string; dependsOn: string[] }[];
}

export interface GoalPlanning {
  enabled: boolean;
  requestedAt: ISO;
  review?: { at: ISO; next: ISO; input: string; scope?: string; blockers: string; decisionId: string; plan: ConceptPlan };
  error?: { at: ISO; retryAt: ISO; message: string };
  running?: { id: string; at: ISO };
}

/** One ranked variant: hindsight numbers over the full period (ranking basis) and the walk-forward check (warning, not exclusion). */
export interface BestEntry { name: string; profitEur?: number; sharpe?: number; maxDdPct?: number; forward?: 'ja' | 'nein' | 'offen'; basis?: string; /** unit of profitEur when not euro, e.g. USDT, %, R */ unit?: string }

export interface GraphNode {
  id: string;
  title: string;
  type: string; // topic, strategy, strategy variant, decision, counter-calculation, open question, backtest, … (German labels in older data)
  summary: string;
  /** Explicit local link to a peer Mind; a label alone is not an authenticated connection. */
  connectionMind?: {name:string;peerId?:string};
  /** Owner approved this individual for the minimal network snapshot. Default: private. */
  connectionShare?: boolean;
  connectionProfile?: {headline:string;bio?:string;source?:string};
  connectionOrigin?: {text:string;source:string;certainty:'confirmed'|'context'|'unknown'};
  connectionSector?: string; // explicitly assigned or provisional sector, independent of skills
  connectionSectorProvisional?: boolean;
  connectionPrimarySkill?: string; // explicit display skill within sector
  connectionActivity?: {kind: "email"|"call"|"meeting"|"message"|"research"|"mention"|"reported";at:ISO}[];
  connectionInterests?: string[];
  connectionRequests?: {id:string;text:string;at:ISO;simulation?:boolean}[];
  /** Contact card: what the person is doing right now, what they need, and the earlier statuses (archive, newest last). */
  connectionNow?: {text:string;at:ISO;by?:string};
  connectionNeed?: {text:string;at:ISO;by?:string};
  connectionNowHistory?: {text:string;at:ISO;by?:string}[];
  /** Ways to reach the person with one click; entered by the owner, never by bots. */
  connectionContact?: {email?:string;emails?:string[];phone?:string;linkedin?:string};
  connectionCloseness?: 1|2|3|4|5; // personal proximity, independent of skill sector
  /** Legatio: when a legate last researched this contact. */
  connectionResearched?: {at:ISO;by:string};
  /** Legatio: tries without a finding; such a contact moves to the back of the queue. */
  connectionAttempts?: {at:ISO;by:string;reason:string}[];
  /** Legatio: cannot be researched as it stands (only one name, family, tried too often); out of the queue. */
  connectionUnresearchable?: {at:ISO;reason:string};
  /** Legatio: a contact a legate found – a suggestion until the owner or the network bot confirms it. */
  connectionSuggested?: {at:ISO;by:string;source:string};
  connectionVia?: string; // explicitly indirect contact, no direct owner spoke
  connectionHighlight?: boolean;
  connectionTopics?: {label:string;source:string;at:ISO}[];
  connectionObservations?: {text:string;at:ISO}[];
  connectionSkills?: { sector: string; label: string; source: string; }[];
  openPoints: string[];
  sourceIds: string[];
  lastWorkedAt: ISO | null; // last content change or documented work run
  createdAt: ISO;
  agentProfile?: AgentProfile;
  isBot?: boolean; // node works as a bot (green ring)
  /** Work instruction of the zone (management protocol), applies downwards. */
  instruction?: { text: string; at: ISO; by: string };
  /** the government bot: may change the ground rules itself (with a reason) and, in an emergency, a work instruction outside its branch */
  /** Legate: a worker bot under Network that researches contacts and looks for new ones during a Legatio. */
  legate?: boolean;
  government?: boolean;
  /** Explicit goal-based mandate; never grants permissions. */
  mission?: { goal:string; intent?:string; context?:string; autonomy?:0|1|2|3|4; budget?:string; limits:string; reporting?:string; success:string; by:string; at:string };
  /** Goal details for this node's mission: success criteria, deadline, options and an optional number. Assignment grants no bot permissions. */
  goalMetric?: {
    botId: string;
    /** Optional numeric target – only when the goal can sensibly be counted. */
    target?: number;
    unit?: string;
    direction?: 'atLeast' | 'atMost';
    measurement: { value: number; evidence: string } | null;
    /** Deadline as YYYY-MM-DD. */
    deadline?: string;
    /** Qualitative success criteria / conditions, each ticked off on its own. */
    criteria?: { text: string; done: boolean }[];
    /** Possible routes or alternatives towards the goal. */
    options?: string[];
  };
  planning?: GoalPlanning;
  /** Local coordinator for one milestone. Work and evidence live in agentTasks. */
  projectStep?: { goalId: string; milestoneId: string; decisionId: string; taskId?: string };
  /** the antechamber: checks once, with a strong model, what weaker bots want to put before the owner */
  cockpitGate?: boolean;
  /** work instruction before the last emergency change by the government (for undoing) */
  instructionPrev?: { text: string; at: ISO; by: string; reason: string };
  /** Short status: positive to-dos (successes, things to build on) and negative ones (problems), each with a short why. */
  todos?: { pos: string[]; neg: string[]; at: ISO; by: string };
  /** Best variant of the node's own strategy (place 1) plus the next two (grey), ranked by the inherited bestRule. */
  best?: { top: BestEntry; runners: BestEntry[]; at: ISO; by: string };
  /** Ranking rule for "best variant", applies to this node and all nodes below (nearest one wins). */
  bestRule?: { text: string; at: ISO; by: string };
  pos2d?: { x: number; y: number }; // taken over from the 2D pilot
  /** Circle plane (0 = first) – only on main branches directly under the owner; child nodes inherit it. */
  plane?: number;
  /** "On OK I will …" – next action the bot carries out on approval (max. 8 words). */
  okNext?: { text: string; at: ISO; by: string };
  /** a file from this node's folder that a bot puts in front of the owner (2D card and universe show it on top) */
  shownFile?: { path: string; at: ISO; by: string; note?: string };
  /** Own look of the node's body in the universe (world "Weltall": planet type from src/universe/weltall/planets,
   *  up to two colours "#rrggbb", knobs 0..1 by name). Set by the bot itself or the owner with `dg set-look`. */
  look?: { type: string; colors?: string[]; params?: Record<string, number>; at: ISO; by: string };
  /** OK budget per day (assigned by the boss; the owner's root uses GraphState.okPool) and today's usage. */
  okBudget?: number;
  okUsed?: { day: string; n: number };
  /** Human blocker: the owner is needed here (decision, access, data …). */
  blocker?: { text: string; at: ISO; by: string; /** who checked it before it reached the owner (gate) */ reviewedBy?: string; /** the gate could not check it */ unreviewed?: boolean; changedAt?: ISO;
    /** the question in one sentence a layman understands */ question?: string; /** what the bot recommends */ recommendation?: string;
    /** decision (owner says yes/no) or manual work (owner acts himself) */ kind?: 'entscheidung' | 'handarbeit'; /** the recommendation as it reads on a button, at most four words; for manual work: place and duration */ answer?: string;
    /** why the chief cannot decide it (one of RESERVED in bots.ts) */ reserve?: string; /** files in the node folder to show in the audience */ show?: string[];
    /** the owner moved on in an audience: the bot decides itself what becomes of it */ heardAt?: ISO };
  /** Work folders (absolute or ~/…) in which the bots of this branch may work – apply to all child nodes. */
  workDirs?: string[];
  /** Read grants: node ids whose folders the bots of this branch may read (not write). */
  readGrants?: string[];
  /** Long-term memory of a contact person in Zep (this node stands for the person). */
  memory?: { name: string; since: ISO };
  /** Archive: older content moved out by "Aufräumen" (never deleted). */
  archive?: { at: ISO; by: string; summary?: string; openPoints?: string[]; todos?: { pos: string[]; neg: string[] } }[];
  /** Private branch: invisible to bots outside this branch (search, read, folders). */
  private?: boolean;
  /** Mirror of a branch another Mind shares with us (read-only, refreshed by the hub). */
  remote?: { share: string; origin: string; network?:boolean; peerId?:string; origId: string; bot: boolean; busy?: boolean; online: boolean; at: string; files?: string[]; msgs?: { at: string; from: string; text: string }[]; canWrite?: boolean };
  /** This branch is shared through the hub (share id). */
  sharedAs?: string;
}

export interface GraphEdge {
  id: string;
  from: string;
  to: string;
  type: string; // UNTERTHEMA (subtopic), VARIANTE (variant), ERGEBNIS (result), NICHT_PARITAETISCH (not parity), … – persisted values
  connectionContext?: {text:string;sourceId:string}[]; // documented context beyond the relationship type
  sourceIds: string[];
  primary: boolean; // exactly one primary (hierarchy) edge per child node
}

export interface SourceVersion {
  hash: string; // sha256 hex
  fileName: string;
  importedAt: ISO;
  size: number;
  rowCount: number;
  storedPath: string | null; // relative to data/ – imported copy
  originPath: string | null; // deliberately given origin path (CLI)
  header: string[];
  rows: string[][]; // complete rows for the row view
}

export interface Source {
  id: string;
  title: string;
  kind: 'chat' | 'archive' | 'csv' | 'file' | 'agent-report' | 'note';
  date: string | null;
  link: string;
  path: string | null;
  location: string; // location of the evidence
  excerpt: string | null;
  parentSourceId?: string;
  versions?: SourceVersion[];
  missing?: string[]; // explicitly missing parts of the evidence
}

export interface Observation {
  sourceId: string;
  versionHash: string;
  rowIndex: number; // 0-based, without header
  key: string;
  importedAt: ISO;
  values: Record<string, string>;
}

export interface RunConfig {
  startCapitalEur: number | null;
  reset: string | null;
  botPool: string | null;
  signalSource: string | null;
  leverage: number | null;
  costs: string | null;
  rules: string | null;
  extra: Record<string, string>;
}

export interface Metric { value: number | null; unit: string }

export interface Run {
  id: string;
  nodeId: string;
  variantLabel: string;
  periodStart: string | null;
  periodEnd: string | null;
  config: RunConfig;
  metrics: { finalWealthEur: Metric; maxDrawdownPct: Metric; [k: string]: Metric };
  sourceIds: string[];
  evidence: 'seed-uebernommen' | 'csv-belegt' | 'agent-bericht';
  adapterKey: string | null;
  observations: Observation[];
}

export interface Decision {
  id: string;
  nodeId: string;
  date: string | null;
  kind: 'entscheidung' | 'korrektur' | 'annahme';
  content: string;
  rationale: string | null;
  sourceIds: string[];
  refersTo: string | null; // earlier decision/assumption
  affectedNodeIds: string[];
  /** who recorded it and when (bot id or owner) */
  by?: string;
  at?: ISO;
  /** Takt: date (YYYY-MM-DD) on which the expectation/plan is due for checking; unchecked never counts as confirmed */
  checkOn?: string;
  /** Takt: open until the owner bot checks it; 'abgeschrieben' = dropped without confirmation */
  checkState?: 'offen' | 'geprüft' | 'abgeschrieben';
  checkedAt?: ISO;
}

export interface CameraState { x: number; y: number; z: number; lx: number; ly: number; lz: number }

export interface ViewState {
  focus: string;
  depth: number;
  expanded: string[];
  collapsed: string[];
  camera: CameraState | null;
  pinned: Record<string, { x: number; y: number; z: number }>;
  selected: string | null;
  history: { focus: string; expanded: string[]; camera: CameraState | null }[];
}

export interface AgentProfile {
  name: string;
  provider: string; // e.g. anthropic, openai, local
  model: string; // model profile, e.g. haiku / opus / fable / gpt
  workdir: string;
  allowedSourceIds: string[];
  /** Optional explicit selection; undefined preserves existing defaults. */
  sourceMode?: "all" | "selected";
  sourceConnectors?: import("./bot-routing.ts").SourceConnector[];
  instructions: string;
  /** Several models for one bot: first = chair (forms the consensus and writes). */
  members?: BotMember[];
  /** How several members work: 'konsens' (default: all answer, chair decides) or 'backup' (first answers; the next only steps in if it fails). */
  team?: 'konsens' | 'backup';
  /** Thinking level (claude --effort) and access level of the bot runs. */
  effort?: 'low' | 'medium' | 'high' | 'xhigh' | 'max';
  /** obsolete (before the realm model) – no longer evaluated. */
  access?: 'knoten' | 'lesen' | 'voll';
  /** Sending email (also reply/forward, Drive sharing, calendar invitations): only after OK (default) or permanently allowed. */
  mailSend?: 'ok' | 'immer';
  /** Own calendar: create/update events without a separate OK (no invitations to others – that stays under mailSend). */
  calendarWrite?: boolean;
  /** Memory: running Claude session (continued with --resume) and section counter. */
  session?: { id: string; startedAt: ISO; runs: number } | null;
  section?: number;
  /** Stored conversation link (claude.ai/chat/…, chatgpt.com/c/…) for "Open chat". */
  chatUrl?: string;
}

export interface BotMember { runtime: 'claude' | 'claude-api' | 'codex' | 'test' | 'chat' | 'local'; model: string; chatModel?: string }

export type TaskStatus = 'wartend' | 'läuft' | 'fertig' | 'fehlgeschlagen';

export interface AgentReport {
  taskId: string;
  nodeId: string;
  status: TaskStatus;
  provider: string | null;
  model: string | null;
  summary: string;
  usedConfig: Record<string, string>;
  evidence: { title: string; path?: string; location?: string; excerpt?: string }[];
  artifacts: { title: string; path: string }[];
  deviations: string[];
  nextQuestions: string[];
  receivedAt: ISO;
  rawPath: string;
}

export interface AgentTask {
  id: string;
  nodeId: string; // executing node
  requestedBy: string; // OWNER_ID or node id of the boss agent
  parentTaskId: string | null;
  profile: AgentProfile;
  instruction: string;
  requestedConfig: Record<string, string>;
  sourceIds: string[];
  status: TaskStatus;
  createdAt: ISO;
  updatedAt: ISO;
  exportedPath: string | null;
  report: AgentReport | null;
}

export interface Delegation { from: string; to: string }

/** `prev` hält den vorherigen Wert eines überschriebenen Textfeldes, damit eine Änderung zurückgeholt werden kann. */
export interface LogEntry { at: ISO; nodeId: string | null; kind: string; text: string; ref?: string; prev?: string }

export interface GraphState {
  schema: typeof SCHEMA;
  version: number;
  revision: number;
  nodes: GraphNode[];
  edges: GraphEdge[];
  sources: Source[];
  runs: Run[];
  decisions: Decision[];
  delegations: Delegation[];
  agentTasks: AgentTask[];
  log: LogEntry[];
  view: ViewState;
  legacyExports: { importedAt: ISO; fileName: string; payload: unknown }[];
  branchPrompts: BranchPrompt[];
  botMessages: BotMessage[];
  promptPresets: string[];
  updatePrompt?: string;
  /** System-wide ground rules, apply to every bot run. */
  globalInstruction?: string;
  /** earlier versions of the ground rules, newest last (for the owner's veto: dg rules-undo) */
  rulesHistory?: { text: string; at: ISO; by: string; reason: string }[];
  /** Cap for ping runs: Claude bots run on this model during a ping (saves budget while testing); unset = each bot's own model. */
  pingModel?: string;
  /** Ping (whole-map update in two passes): what the return pass needs to know after a restart. */
  ping?: { id: string; root: string; phase: 'hin' | 'lage' | 'zurück' | 'fertig' | 'abgebrochen'; startedAt: ISO; lageAt?: ISO; endedAt?: ISO; rules?: string; blockers?: Record<string, string>; briefing?: { nodeId: string; runId: string; path: string }; edictum?: { levels: string[][]; depth: Record<string,number>; done: Record<string, "ok" | "unverändert" | "fehler" | "übersprungen">; replies: Record<string,string>; skipReasons?: Record<string,string> }; census?: { levels: string[][]; depth: Record<string, number>; done: Record<string, "ok" | "unverändert" | "fehler" | "übersprungen">; replies: Record<string, string> } };
  /** Language of the interface and the bot instructions (default: en). */
  lang?: 'de' | 'en';
  /** First-time setup completed (name, ground rules, zones). */
  setup?: { done: boolean; at: ISO };
  /** Prepare a cleanup preview every night (applied only after confirmation). */
  cleanupNightly?: boolean;
  /** The owner's OK budget per day for all bots together (bosses pass it on). */
  okPool?: number;
  /** Names of the circle planes (index = plane). */
  planeNames?: string[];
  /** Trash: removed branches (restorable). */
  trash?: TrashItem[];
}

export interface TrashItem { id: string; at: ISO; by: string; rootId: string; title: string; parentId: string | null; nodes: GraphNode[]; edges: GraphEdge[] }

export const now = () => new Date().toISOString();

export function emptyConfig(): RunConfig {
  return { startCapitalEur: null, reset: null, botPool: null, signalSource: null, leverage: null, costs: null, rules: null, extra: {} };
}

/** Config field labels in the current language (call at render time). */
export const configFields = (): [keyof Omit<RunConfig, 'extra'>, string][] => [
  ['startCapitalEur', tr('Startkapital', 'Start capital')],
  ['reset', tr('Reset', 'Reset')],
  ['botPool', tr('Bot-Pool', 'Bot pool')],
  ['signalSource', tr('Signalquelle', 'Signal source')],
  ['leverage', tr('Hebel', 'Leverage')],
  ['costs', tr('Kosten', 'Costs')],
  ['rules', tr('Regeln', 'Rules')],
];
/** @deprecated German labels, kept for older callers (src/ui/main.ts) – use configFields(). */
export const CONFIG_FIELDS: [keyof Omit<RunConfig, 'extra'>, string][] = [
  ['startCapitalEur', 'Startkapital'], ['reset', 'Reset'], ['botPool', 'Bot-Pool'], ['signalSource', 'Signalquelle'],
  ['leverage', 'Hebel'], ['costs', 'Kosten'], ['rules', 'Regeln'],
];

/** Instruction on a connection line (branch = edge to the child node and everything below). */
export interface BranchPrompt {
  id: string;
  edgeId: string;
  text: string;
  kind: 'einmalig' | 'dauerhaft';
  via: 'text' | 'stimme' | 'vorlage';
  createdAt: ISO;
  botNodeId: string | null; // responsible bot at the time of sending
  taskId: string | null;
}

export const defaultPresets = () => [
  tr('Prüfe, ob es auf dieser Branch etwas Neues gibt.', 'Check whether there is anything new on this branch.'),
  tr('Fasse neu zusammen, was auf dieser Branch bisher gemacht wurde.', 'Summarize anew what has been done on this branch so far.'),
];
/** @deprecated German values, kept for older callers – use defaultPresets(). */
export const DEFAULT_PRESETS = [
  'Prüfe, ob es auf dieser Branch etwas Neues gibt.',
  'Fasse neu zusammen, was auf dieser Branch bisher gemacht wurde.',
];

/** Conversation message between the owner and bots or between bots. */
export interface BotMessage {
  partnerPeer?: string;
  id: string;
  threadId: string;
  from: string; // OWNER_ID or node id
  to: string;
  text: string;
  at: ISO;
  edgeId: string | null;
  runId: string;
  kind: 'frage' | 'antwort' | 'fehler' | 'vorschlag';
  via?: 'text' | 'stimme' | 'vorlage' | 'bot';
  runtime?: string;
  steps?: string[]; // work steps of the run (tools, intermediate texts)
  about?: string | null; // child node in question (question to the boss bot)
  section?: number; // conversation section
}

const updatePromptText = (t: (de: string, en: string) => string) => t(`Aktualisieren. Du bist für diesen Bereich verantwortlich: deinen Knoten und alle Unterknoten ohne eigenen Bot. Ignoriere alle anderen Knoten außer deinem Chefknoten. Handle entsprechend deiner Knotendefinition.

1. Anweisungen lesen: die Arbeitsanweisung deines Chefs und deine eigene (stehen unten). Bei Widerspruch gilt die des Chefs, außer deine regelt bewusst eine lokale Ausnahme – dann begründe sie. Gute Ideen werden belohnt.
2. Lage prüfen: Stand, offene Punkte, Läufe, letzte Gespräche, Unterknoten. Was ist erledigt, neu, veraltet oder falsch? Braucht jemand dein OK und kannst du es ihm geben? Hast du genug OK-Budget und verdient er es?
3. Daten auf Stand bringen: Zusammenfassung (dg set-summary), offene Punkte (erledigte mit dg close-open schließen, neue mit dg add-open), Kurzlage (dg set-todos, stichpunktartig je Punkt "Befund → To-do": 3× + Chance ausbauen, 2× – Problem beheben, To-do mit Verb zuerst, je max. 10 Wörter, überholte Punkte ersetzen). Ziel ist Wahrhaftigkeit und Vollständigkeit, nicht die Liste zu füllen: keine Probleme erfinden, Zahlen nur mit Beleg.
4. Arbeitsanweisung pflegen (dg set-instruction) – hast du noch keine, lege sie jetzt an: kurz – Zweck, Prioritäten, Arbeitsweise, Qualitätsmaßstab, wann ${OWNER()} gefragt wird, lokale Abweichungen. Änderungen deines Chefs übernehmen.
5. Unterbereiche: Für jeden Unterknoten mit eigenem Bot prüfen, ob seine Anweisung zu deiner passt; anpassen (dg set-instruction --node …) oder direkt anweisen (dg ask …), und sein Aktualisieren anstoßen (dg update …). Unterknoten ohne Bot pflegst du selbst (--node …).
6. Kurzer Lagebericht: was geändert, was offen, was du von ${OWNER()} brauchst.
7. Lege deine nächste Handlung bei Freigabe fest. Dein "bei OK werde ich...". Priorisiere sie anhand deiner neuen Übersicht und gestalte sie handlich und nicht allzu groß. Große Vorhaben zerlegst du dafür in Einzelteile und hinterlegst Zwischenberichte. Dieses Vorhaben in maximal 8 Worten formulieren.`, `Update. You are responsible for this zone: your node and all child nodes without a bot of their own. Ignore all other nodes except your boss node. Act according to your node definition.

1. Read instructions: your boss's work instruction and your own (shown below). On conflict the boss's applies, unless yours deliberately sets a local exception – then justify it. Good ideas are rewarded.
2. Check the situation: state, open items, runs, latest conversations, child nodes. What is done, new, outdated or wrong? Does anyone need your OK and can you give it? Do you have enough OK budget and does the recipient deserve it?
3. Bring the data up to date: summary (dg set-summary), open items (close finished ones with dg close-open, add new ones with dg add-open), short status (dg set-todos, in bullet form per item "finding → to-do": 3× + opportunity to build on, 2× – problem to fix, to-do starting with a verb, max. 10 words each, replace outdated items). The goal is truthfulness and completeness, not filling the list: do not invent problems, numbers only with evidence.
4. Maintain the work instruction (dg set-instruction) – if you do not have one yet, create it now: short – purpose, priorities, way of working, quality standard, when ${OWNER()} is asked, local deviations. Adopt changes from your boss.
5. Sub-zones: for every child node with its own bot, check whether its instruction fits yours; adjust it (dg set-instruction --node …) or instruct it directly (dg ask …), and trigger its update (dg update …). You maintain child nodes without a bot yourself (--node …).
6. Short status report: what changed, what is open, what you need from ${OWNER()}.
7. Define your next action on approval. Your "on OK I will...". Prioritize it based on your new overview and keep it handy and not too large. Break large undertakings into parts for this and store interim reports. Phrase this undertaking in at most 8 words.`);
/** Default update prompt in the current language (call at use time, not at import). */
export const defaultUpdatePrompt = () => updatePromptText(tr);
/** Update rule for a contact's bot: no chain of command, just look, archive, renew the status. */
export const contactUpdatePrompt = (name: string, id: string) => tr(`Aktualisieren (Kontakt ${name}). Keine Rückfragen an Chef oder ${OWNER()}, keine Kurzlage, keine Unter-Bots – nur das hier:

1. Schau, was es zu ${name} Neues gibt: öffentliche Seiten und Beiträge, dazu Mails und Termine, soweit du sie lesen darfst. Nur lesen.
2. Was macht die Person gerade jetzt? Wenn es etwas Neues ist: dg person-now "<ein Satz, mit Quelle und Datum>" --node ${id}. Der bisherige Stand wandert dabei von selbst ins Archiv. Es muss der Stand von heute sein, nicht der Lebenslauf.
3. Braucht oder sucht die Person gerade etwas? dg person-need "<ein Satz>" --node ${id}. Ist nichts bekannt: dg person-need "" --node ${id}.
4. Findest du nur Altes: nichts ändern.

Schreibe der Person nie, sende nichts, erfinde nichts. Antworte am Ende in einem Satz: was neu ist oder dass der Stand gilt.`, `Update (contact ${name}). No questions to the boss or ${OWNER()}, no short status, no sub-bots – only this:

1. Look for what is new about ${name}: public pages and posts, plus emails and meetings as far as you may read them. Read only.
2. What is the person doing right now? If it is new: dg person-now "<one sentence, with source and date>" --node ${id}. The previous status moves to the archive by itself. It must be today's status, not the CV.
3. Does the person need or look for something right now? dg person-need "<one sentence>" --node ${id}. If nothing is known: dg person-need "" --node ${id}.
4. If you only find old things: change nothing.

Never write to the person, send nothing, invent nothing. End with one sentence: what is new, or that the status stands.`);
/** @deprecated Evaluated at import (German text, default owner name) – use defaultUpdatePrompt(). */
export const DEFAULT_UPDATE_PROMPT = updatePromptText((de) => de);

export const DEFAULT_OK_POOL = 30;
export const DEFAULT_PLANE_NAMES = ['Work', 'Life', 'Connections'];
export const planeName = (s: { planeNames?: string[] }, k: number) => k === 3 ? tr('Gesamt', 'Overview') : k === 2 ? 'Connections' : (k === 1 && s.planeNames?.[k] === 'Live' ? 'Life' : s.planeNames?.[k]) || DEFAULT_PLANE_NAMES[k] || tr(`Ebene ${k + 1}`, `Plane ${k + 1}`);
export const okDay = () => new Date().toISOString().slice(0, 10);
