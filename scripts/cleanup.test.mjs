// Unit: Aufräumen (src/server/cleanup.ts, cleanup-recovery.ts): Vorschau anwenden, Altes ins Archiv, Rückgängig. Tempordner, kein Modell.
import { test, after } from "node:test";
import assert from "node:assert/strict";
import { mkdtempSync, mkdirSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

const TMP = mkdtempSync(join(tmpdir(), "mind-aufraeumen-"));
process.env.DECISION_GRAPH_DATA = TMP; // vor dem Import: DATA_DIR wird beim Import gelesen
const store = await import("../src/server/store.ts");
const { starterState } = await import("../src/core/seed.ts");
const c = await import("../src/server/cleanup.ts");
const rec = await import("../src/server/cleanup-recovery.ts");
after(() => {
  // bots.ts (von cleanup.ts importiert) startet beim Import ein Intervall, das den Prozess sonst offen hält.
  const g = globalThis;
  if (g.__mindOrphanSweep) clearInterval(g.__mindOrphanSweep);
  if (g.__mindCleanup?.nightly) clearInterval(g.__mindCleanup.nightly);
  rmSync(TMP, { recursive: true, force: true });
});

const fields = (n) => ({
  summary: n.summary ?? "",
  openPoints: [...(n.openPoints ?? [])],
  todos: n.todos ? { pos: [...n.todos.pos], neg: [...n.todos.neg] } : null,
});
const writePreview = (p) => {
  mkdirSync(join(TMP, "cleanup"), { recursive: true });
  writeFileSync(join(TMP, "cleanup", "preview.json"), JSON.stringify(p));
};

test("ohne Vorschau: nichts zu lesen, nichts anzuwenden", () => {
  assert.equal(c.readPreview(), null);
  assert.equal(c.previewExists(), false);
  assert.equal(c.cleanupRunning(), false);
  assert.deepEqual(c.applyPreview(["x"]), { applied: 0, skipped: [] });
});

test("Anwenden: Neues gesetzt, Altes im Archiv, Rückgängig stellt den Stand her", () => {
  const s = starterState();
  assert.equal(store.writeState(s, null).ok, true);
  const state = store.readState();
  const node = state.nodes[0];
  const old = fields(node);
  const neu = { ...old, summary: "Neu verdichtet" };
  writePreview({
    at: new Date().toISOString(),
    status: "fertig",
    done: 1,
    total: 1,
    errors: [],
    by: "test",
    items: [{ id: node.id, title: node.title, old, new: neu, why: "Test" }],
  });

  const before = store.readState().revision;
  assert.deepEqual(c.applyPreview([node.id]), { applied: 1, skipped: [] });
  const after1 = store.readState();
  const n1 = after1.nodes.find((x) => x.id === node.id);
  assert.equal(n1.summary, "Neu verdichtet");
  assert.equal(n1.archive.at(-1).summary, old.summary);
  assert.equal(c.readPreview().appliedIds[0], node.id);
  assert.equal(c.readPreview().applied !== undefined, true);

  const st = rec.cleanupUndoStatus();
  assert.equal(st.available, true);
  assert.equal(rec.restoreCleanup("falsche-id").ok, false);
  assert.equal(rec.restoreCleanup(st.checkpointId).ok, true);
  assert.equal(store.readState().nodes.find((x) => x.id === node.id).summary, old.summary);
  assert.ok(store.readState().revision > before);
  assert.equal(rec.cleanupUndoStatus().available, false); // Stand hat sich bewegt, alter Beleg gilt nicht mehr
});

test("Anwenden: ein Knoten, der sich seit der Vorschau geändert hat, wird übersprungen", () => {
  const node = store.readState().nodes[1] ?? store.readState().nodes[0];
  const old = { summary: "ganz anders als im Knoten", openPoints: [], todos: null };
  writePreview({
    at: new Date().toISOString(),
    status: "fertig",
    done: 1,
    total: 1,
    errors: [],
    by: "test",
    items: [{ id: node.id, title: node.title, old, new: { ...old, summary: "x" }, why: "" }],
  });
  assert.deepEqual(c.applyPreview([node.id]), { applied: 0, skipped: [node.title] });
});
