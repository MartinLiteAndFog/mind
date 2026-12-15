// Unit: Forschungsgedächtnis (src/server/research.ts). Zep wird ersetzt, nichts verlässt den Rechner, Tempordner.
import { test, after } from "node:test";
import assert from "node:assert/strict";
import { mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

const TMP = mkdtempSync(join(tmpdir(), "mind-forschung-"));
process.env.DECISION_GRAPH_DATA = TMP; // vor dem Import: DATA_DIR wird beim Import gelesen
delete process.env.ZEP_API_KEY;
const r = await import("../src/server/research.ts");
after(() => rmSync(TMP, { recursive: true, force: true }));

const state = {
  nodes: [
    { id: "quant", title: "Quant" },
    { id: "q1", title: "Strategie A" },
    { id: "andere", title: "Etwas anderes" },
  ],
  edges: [{ from: "quant", to: "q1", primary: true }],
  decisions: [
    {
      id: "d1",
      nodeId: "q1",
      kind: "entscheidung",
      content: "Nutze research/a/bericht.md",
      rationale: "Beobachtet: x. Erwartet: y.",
      sourceIds: [],
      date: "2026-12-01",
    },
  ],
  sources: [],
};

test("Forschungsknoten: Wurzel und alles darunter, sonst nicht", () => {
  assert.equal(r.isResearchNode(state, "quant"), true);
  assert.equal(r.isResearchNode(state, "q1"), true);
  assert.equal(r.isResearchNode(state, "andere"), false);
  assert.equal(r.isResearchNode(state, "gibt-es-nicht"), false);
});

test("Begründung wird in feste Teile zerlegt", () => {
  assert.deepEqual(r.splitRationale(null), {});
  assert.deepEqual(r.splitRationale("nur Text"), { text: "nur Text" });
  const p = r.splitRationale("Vorweg. Beobachtet: a. Ursache: b. Erwartet: c. Ergebnis: d. Quelle: e.");
  assert.deepEqual(p, { text: "Vorweg.", beobachtet: "a", ursache: "b", erwartet: "c", ergebnis: "d", quelle: "e" });
});

test("Dateipfade im Text werden gefunden, ohne Doppelte", () => {
  const t = "siehe research/a/bericht.md und ~/x/daten.csv, nochmal research/a/bericht.md";
  assert.deepEqual(r.pathsIn(t), ["research/a/bericht.md", "~/x/daten.csv"]);
  assert.deepEqual(r.pathsIn("kein Pfad"), []);
});

test("Chat-Schritte: gültige Zeile, kaputte Zeilen werden gemeldet statt geraten", () => {
  const text = [
    "```",
    '{"datum":"2026-11-28","chat":"c1","stufe":"1","id":"s1","kind":"entscheidung","was":"Erster Schritt"}',
    "kein json",
    '{"datum":"28.11.","id":"s2","was":"x"}',
    '{"datum":"2026-11-28","id":"s1","was":"doppelt"}',
    '{"datum":"2026-11-29","id":"s3","was":""}',
    '{"datum":"2026-11-29","id":"s4","kind":"unbekannt","was":"y"}',
    "```",
  ].join("\n");
  const { steps, errors } = r.parseChatSteps(text);
  assert.deepEqual(
    steps.map((s) => [s.id, s.kind]),
    [
      ["s1", "entscheidung"],
      ["s4", "annahme"],
    ],
  );
  assert.equal(errors.length, 4);
  assert.match(errors[0], /kein gültiges JSON/);
});

test("Trockenlauf des Imports sendet nichts und schreibt keinen Stand", async () => {
  const { steps } = r.parseChatSteps('{"datum":"2026-11-28","chat":"c","id":"s1","was":"Schritt"}');
  let calls = 0;
  const orig = { ...r.transport };
  r.transport.add = async () => {
    calls++;
  };
  r.transport.ensure = async () => {
    calls++;
  };
  try {
    const res = await r.importChatSteps(state, "q1", "rekonstruktion/a.jsonl", steps, true);
    assert.deepEqual(res, { sent: ["s1"], skipped: [], failed: [] });
    assert.equal(calls, 0);
  } finally {
    Object.assign(r.transport, orig);
  }
});

test("Echter Import ohne Schlüssel bricht ab, statt still zu scheitern", async () => {
  const { steps } = r.parseChatSteps('{"datum":"2026-11-28","chat":"c","id":"s1","was":"Schritt"}');
  const orig = { ...r.transport };
  r.transport.enabled = () => false;
  try {
    await assert.rejects(r.importChatSteps(state, "q1", "a.jsonl", steps, false), /ZEP_API_KEY/);
  } finally {
    Object.assign(r.transport, orig);
  }
});

test("Offene Schritte und Status ohne Zep", () => {
  assert.deepEqual(r.pendingResearch(state), ["d1"]);
  const st = r.researchStatus();
  assert.equal(st.enabled, false);
  assert.equal(st.sent, 0);
  assert.equal(st.queued, 0);
});

test("Warum-Text: leer und mit Treffern", () => {
  assert.match(r.whyText([]), /nichts dazu gefunden/);
  const t = r.whyText([
    { kind: "episode", text: "Schritt A" },
    { kind: "fact", text: "Fakt B", validAt: "2026-12-01T00:00:00Z" },
  ]);
  assert.match(t, /## Forschungsschritte/);
  assert.match(t, /Fakt B \(gültig ab 2026-12-01\)/);
});

test("Frage nach dem Warum hängt den Knotentitel an, außer an der Wurzel", async () => {
  const orig = { ...r.transport };
  const asked = [];
  r.transport.search = async (_g, q) => {
    asked.push(q);
    return [];
  };
  try {
    await r.askWhy(state, "q1", "Warum?");
    await r.askWhy(state, "quant", "Warum?");
    assert.deepEqual(asked, ["Warum? (Strategie A)", "Warum?"]);
  } finally {
    Object.assign(r.transport, orig);
  }
});
