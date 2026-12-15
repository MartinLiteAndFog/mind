// Regenerates fixtures/demo/state.json: an invented demo world that shows something in every function
// (map, universe, city, quant workbench, connections, share/hub). Synthetic data only, no real data.
// Run: node --import tsx scripts/e2e/make-demo-fixture.ts
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { starterState } from "../../src/core/seed.ts";

const out = join(dirname(fileURLToPath(import.meta.url)), "fixtures", "demo");
const st: any = starterState("Demo Owner");
st.lang = "de";
st.setup = { done: true, at: "2026-12-01T09:00:00.000Z" };
st.revision = 1;
const owner = st.nodes[0];
owner.summary = "Zentrum der Demo: erfundene Bereiche mit Beispielinhalten.";

const day = (n: number) => new Date(Date.UTC(2026, 11, n, 9, 0, 0)).toISOString();
const SINCE = day(1);
const slugList = new Set<string>(["owner"]);

function add(parent: string, id: string, title: string, extra: Record<string, unknown> = {}) {
  if (slugList.has(id)) throw new Error(`duplicate id ${id}`);
  slugList.add(id);
  st.nodes.push({
    id,
    title,
    type: "Thema",
    summary: "",
    openPoints: [],
    sourceIds: [],
    lastWorkedAt: day(10),
    createdAt: SINCE,
    ...extra,
  });
  st.edges.push({ id: `${parent}>${id}`, from: parent, to: id, type: "UNTERTHEMA", sourceIds: [], primary: true });
  return id;
}
const cross = (from: string, to: string, type: string) =>
  st.edges.push({ id: `${from}>${to}`, from, to, type, sourceIds: [], primary: false });

// ── Map and universe: five invented branches ────────────────────────────────
const areas: [string, string, number, string[]][] = [
  [
    "garten",
    "Garten & Haus",
    0,
    ["Hochbeet planen", "Regentonne anschließen", "Wintergemüse", "Kompost anlegen", "Werkzeug ordnen"],
  ],
  [
    "reisen",
    "Reisen",
    0,
    [
      "Küstenweg im Frühjahr",
      "Bahnreise Nordland",
      "Packliste",
      "Unterkünfte vergleichen",
      "Reisekasse",
      "Fotos sortieren",
      "Reiseapotheke",
    ],
  ],
  [
    "lernen",
    "Lernen & Sprachen",
    1,
    ["Spanisch Grundlagen", "Statistik wiederholen", "Lesekreis Sachbuch", "Notizen-System", "Vortrag vorbereiten"],
  ],
  [
    "musik",
    "Musik & Kultur",
    1,
    ["Chorprobe Mittwoch", "Konzert im Park", "Heimaufnahme Gitarre", "Plattenregal sortieren"],
  ],
  [
    "gesundheit",
    "Gesundheit & Sport",
    2,
    [
      "Laufplan zehn Kilometer",
      "Schlaf-Protokoll",
      "Mobilität Morgenroutine",
      "Check-up-Termin",
      "Ernährung umstellen",
      "Wanderung Wochenende",
    ],
  ],
];
for (const [id, title, plane, kids] of areas) {
  add("owner", id, title, { plane, summary: `Beispielbereich „${title}“ der Demo.`, lastWorkedAt: day(12) });
  kids.forEach((k, i) =>
    add(id, `${id}-${i + 1}`, k, {
      summary: `Erfundener Unterpunkt: ${k}.`,
      openPoints: i % 2 === 0 ? [`${k}: nächsten Schritt festlegen`] : [],
      lastWorkedAt: day(5 + i),
    }),
  );
}
const garten = st.nodes.find((n: any) => n.id === "garten");
garten.isBot = true;
garten.okNext = { text: "Beetplan als Entwurf anlegen", at: day(14), by: "garten" };
garten.todos = {
  pos: ["Tomaten haben gut getragen", "Kompost läuft"],
  neg: ["Regentonne tropft"],
  at: day(14),
  by: "garten",
};
st.nodes.find((n: any) => n.id === "reisen-2").blocker = {
  text: "Fährverbindung muss entschieden werden.",
  at: day(13),
  by: "reisen",
  question: "Soll die Fähre oder der Zug gebucht werden?",
  recommendation: "Zug, weil flexibler",
  kind: "entscheidung",
  answer: "Zug buchen",
};

// ── Quant workbench and city: invented strategies ────────────────────────────
add("owner", "quant", "Quant", {
  plane: 1,
  summary: "Erfundene Handelsforschung für die Vorführung.",
  lastWorkedAt: day(14),
  instruction: { text: "Nur Beispielrechnungen, keine echten Märkte.", at: day(2), by: "owner" },
});
const desks: [string, string][] = [
  ["strategien", "Strategien"],
  ["allocation", "Allocation"],
  ["live-produkt", "Live & Produkt"],
  ["werkstatt-code-daten-ablage", "Werkstatt, Code, Daten, Ablage"],
];
for (const [id, title] of desks)
  add("quant", id, title, { summary: `Arbeitsplatz „${title}“ im Demo-Büro.`, lastWorkedAt: day(13) });
const variants: [string, string, string, number, number, number][] = [
  ["momentum-demo", "Momentum Demo", "strategien", 1240, 0.9, -18.5],
  ["mean-reversion-demo", "Mean Reversion Demo", "strategien", 860, 0.7, -12.1],
  ["breakout-demo", "Breakout Demo", "strategien", 420, 0.4, -25.3],
];
for (const [id, title, parent, profit, sharpe, dd] of variants) {
  add(parent, id, title, {
    type: "Strategie",
    summary: `Erfundene Beispielstrategie ${title}.`,
    lastWorkedAt: day(11),
    best: {
      top: {
        name: `${title} A`,
        profitEur: profit,
        sharpe,
        maxDdPct: dd,
        forward: "ja",
        basis: "Erfundene Zahlen, nur zur Ansicht.",
      },
      runners: [
        {
          name: `${title} B`,
          profitEur: Math.round(profit * 0.7),
          sharpe: +(sharpe * 0.8).toFixed(2),
          maxDdPct: dd - 4,
          forward: "offen",
        },
        {
          name: `${title} C`,
          profitEur: Math.round(profit * 0.5),
          sharpe: +(sharpe * 0.6).toFixed(2),
          maxDdPct: dd - 8,
          forward: "nein",
        },
      ],
      at: day(12),
      by: "demo",
    },
  });
}
const strat = st.nodes.find((n: any) => n.id === "strategien");
strat.todos = {
  pos: ["Momentum zeigt stabile Vorwärtswerte"],
  neg: ["Breakout hat hohen Drawdown"],
  at: day(13),
  by: "demo",
};
strat.openPoints = ["Kosten im Modell prüfen", "Zeitraum verlängern"];
st.nodes.find((n: any) => n.id === "allocation").blocker = {
  text: "Gewichtung braucht eine Entscheidung.",
  at: day(13),
  by: "demo",
  question: "Gleich gewichten oder nach Risiko?",
  kind: "entscheidung",
  answer: "Nach Risiko",
};
st.nodes.find((n: any) => n.id === "live-produkt").okNext = {
  text: "Beispiel-Bericht als Entwurf erstellen",
  at: day(14),
  by: "demo",
};
st.runs = variants.map(([id, title, , profit, , dd], i) => ({
  id: `run-${id}`,
  nodeId: id,
  variantLabel: `${title} A`,
  periodStart: "2024-01-01",
  periodEnd: "2025-12-31",
  config: {
    startCapitalEur: 10000,
    reset: null,
    botPool: null,
    signalSource: null,
    leverage: 1,
    costs: "0,1 % je Handel",
    rules: null,
    extra: {},
  },
  metrics: { finalWealthEur: { value: 10000 + profit, unit: "EUR" }, maxDrawdownPct: { value: dd, unit: "%" } },
  sourceIds: [],
  evidence: "seed-uebernommen",
  adapterKey: null,
  observations: [],
  order: i,
}));
st.decisions = [
  ["strategien", "entscheidung", "Momentum bleibt die Hauptstrategie", "Beste Vorwärtswerte im Demo-Zeitraum."],
  ["allocation", "annahme", "Kosten werden pauschal mit 0,1 % angesetzt", "Vereinfachung für die Vorführung."],
  ["live-produkt", "korrektur", "Bericht erscheint wöchentlich statt täglich", "Weniger Rauschen."],
].map(([nodeId, kind, content, rationale], i) => ({
  id: `dec-demo-${i + 1}`,
  nodeId,
  date: day(8 + i),
  kind,
  content,
  rationale,
  sourceIds: [],
  refersTo: null,
  affectedNodeIds: [nodeId],
  by: "demo",
  at: day(8 + i),
}));

// ── Connections: invented people in the network ──────────────────────────────
add("owner", "netzwerken", "Netzwerk", { plane: 2, summary: "Erfundene Kontakte der Demo." });
for (const [id, title] of [
  ["familie", "Familie"],
  ["freunde", "Freunde"],
  ["bekanntschaften", "Bekanntschaften"],
  ["geschaeftskontakte", "Geschäftskontakte"],
  ["zuordnung-offen", "Weitere Kontakte"],
])
  add("netzwerken", id, title);
const sectors = [
  "Handwerk & Technik",
  "Architektur & Design",
  "Kunst & Kultur",
  "Bildung & Sprachen",
  "Gesundheit",
  "Business & Investment",
];
const names: [string, string, number, number, string, string][] = [
  ["Mira Beispiel", "freunde", 1, 0, "Tischlerin", "Tischlerei und Möbelreparatur"],
  ["Jonas Muster", "freunde", 2, 1, "Architekt", "Wohnungsbau und Umbau"],
  ["Lea Probe", "freunde", 2, 2, "Malerin", "Ausstellungen und Workshops"],
  ["Tobias Demo", "bekanntschaften", 4, 3, "Sprachlehrer", "Spanisch für Anfänger"],
  ["Nora Test", "familie", 1, 4, "Physiotherapeutin", "Rücken und Mobilität"],
  ["Elias Platz", "geschaeftskontakte", 5, 5, "Finanzberater", "Vorsorge und Anlagen"],
  ["Sara Fiktiv", "bekanntschaften", 4, 2, "Kuratorin", "Kleine Galerien"],
  ["Paul Vorlage", "freunde", 3, 0, "Elektriker", "Haustechnik"],
  ["Ida Skizze", "geschaeftskontakte", 5, 1, "Landschaftsplanerin", "Gärten und Parks"],
  ["Kai Entwurf", "zuordnung-offen", 5, 4, "Trainer", "Laufgruppen"],
  ["Anja Modell", "familie", 1, 3, "Lehrerin", "Grundschule"],
  ["Ben Beispiel", "freunde", 2, 5, "Gründer", "Kleine Start-ups"],
];
names.forEach(([title, parent, closeness, sector, skill, summary], i) => {
  const id = `person-${i + 1}`;
  add(parent, id, title, {
    type: "Person",
    summary,
    connectionCloseness: closeness,
    connectionSector: sectors[sector],
    connectionSkills: [{ sector: sectors[sector], label: skill, source: "Owner" }],
    connectionPrimarySkill: skill,
    connectionShare: i < 4,
    connectionContact: { email: `${id}@example.org` },
    connectionInterests: ["Gärten", "Musik", "Reisen"].slice(0, 1 + (i % 3)),
    connectionActivity:
      i < 8 ? [{ kind: (["email", "call", "meeting", "message"] as const)[i % 4], at: day(3 + i) }] : [],
    ...(i < 5
      ? { connectionNow: { text: `Arbeitet gerade an: ${skill} – Beispielprojekt ${i + 1}`, at: day(12), by: "owner" } }
      : {}),
    ...(i < 3
      ? { connectionNeed: { text: "Sucht Unterstützung bei einem Beispielvorhaben", at: day(12), by: "owner" } }
      : {}),
    ...(i === 0 ? { connectionHighlight: true } : {}),
  });
  cross("owner", id, closeness <= 3 ? "FRIEND" : "KENNT");
});
cross("person-1", "person-2", "KENNT");
cross("person-2", "person-3", "KENNT");
cross("person-3", "person-7", "KENNT");
cross("person-5", "person-11", "FAMILIE");
cross("person-8", "person-1", "KENNT");
cross("person-9", "person-2", "KENNT");

// ── Share and hub: one branch shared by us, one mirror of a partner's branch ──
st.nodes.find((n: any) => n.id === "musik").sharedAs = "share-demo-musik";
add("owner", "partner-garten", "Gartenprojekt von Partnerin Beispiel", {
  plane: 2,
  summary: "Spiegel eines geteilten Zweigs (nur lesbar).",
  remote: {
    share: "share-demo-partner",
    origin: "Partnerin Beispiel",
    origId: "partner-wurzel",
    bot: false,
    online: true,
    at: day(14),
    canWrite: false,
    files: ["beetplan.md", "pflanzliste.md"],
    msgs: [
      { at: day(13), from: "Partnerin Beispiel", text: "Hier ist der Beetplan für das Frühjahr." },
      { at: day(14), from: "Demo Owner", text: "Danke, die Pflanzliste schaue ich mir an." },
    ],
  },
});

st.log.push({ at: day(14), nodeId: null, kind: "seed", text: "Demo-Daten geladen (erfunden)." });
mkdirSync(out, { recursive: true });
writeFileSync(join(out, "state.json"), JSON.stringify(st, null, 2) + "\n");
console.log(`demo fixture: ${st.nodes.length} nodes, ${people_count()} people`);
function people_count() {
  return st.nodes.filter((n: any) => n.type === "Person").length;
}
