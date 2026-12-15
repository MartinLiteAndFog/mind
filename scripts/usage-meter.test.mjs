// Unit: Verbrauchszähler (src/server/usage-meter.ts) und Abrechnungsabgleich (billing.ts). Kein Netz, kein Port, Tempordner.
import { test, after } from "node:test";
import assert from "node:assert/strict";
import { mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

const TMP = mkdtempSync(join(tmpdir(), "mind-verbrauch-"));
process.env.DECISION_GRAPH_DATA = TMP; // vor dem Import: DATA_DIR wird beim Import gelesen
const m = await import("../src/server/usage-meter.ts");
const b = await import("../src/server/billing.ts");
after(() => rmSync(TMP, { recursive: true, force: true }));

const caught = [];
m.setUsageSink((e) => caught.push(e));
const meta = { node: "n1", runtime: "claude", billing: "abo" };

test("Nachricht mit gleicher ID zählt einmal, der größte Wert je Feld gewinnt", () => {
  caught.length = 0;
  m.meterStart("r1", meta);
  m.meterMessage("r1", "abo", "claude-sonnet-4", "msg1", { input_tokens: 10, output_tokens: 5 });
  m.meterMessage("r1", "abo", "claude-sonnet-4", "msg1", { input_tokens: 10, output_tokens: 20 });
  m.meterResult("r1", "abo", "claude-sonnet-4", { input_tokens: 99, output_tokens: 99 }, 0.5, "s1");
  const out = m.meterFlush("r1", "fertig");
  assert.equal(out.length, 1);
  assert.equal(out[0].source, "stream");
  assert.equal(out[0].requests, 1);
  assert.equal(out[0].tok.in, 10);
  assert.equal(out[0].tok.out, 20);
  assert.equal(out[0].complete, true);
  assert.equal(out[0].cliUsdCumulative, 0.5);
  assert.deepEqual(caught, out);
});

test("abgebrochener Lauf wird auch geschrieben, aber nicht als vollständig", () => {
  caught.length = 0;
  m.meterStart("r2", meta);
  m.meterMessage("r2", "abo", "claude-sonnet-4", "a", { input_tokens: 3, output_tokens: 1 });
  const out = m.meterFlush("r2", "abgebrochen");
  assert.equal(out.length, 1);
  assert.equal(out[0].complete, false);
  assert.match(out[0].note, /nicht regulär beendet/);
});

test("ohne Nutzungsdaten bleibt ein Datensatz „unbekannt“, nie eine erfundene Zahl", () => {
  caught.length = 0;
  m.meterStart("r3", meta);
  const out = m.meterFlush("r3", "fertig");
  assert.equal(out.length, 1);
  assert.equal(out[0].model, "?");
  assert.equal(out[0].tierKnown, false);
  assert.equal(out[0].requests, 0);
});

test("API-Schlüssel: nur das Gateway zählt, Strom und Zusammenfassung werden nicht addiert", () => {
  caught.length = 0;
  m.meterStart("r4", { ...meta, runtime: "claude-api", billing: "api" });
  m.meterRequest("r4", "gateway", "claude-sonnet-4", { input_tokens: 7, output_tokens: 2 });
  m.meterMessage("r4", "api", "claude-sonnet-4", "x", { input_tokens: 500, output_tokens: 500 });
  const out = m.meterFlush("r4", "fertig");
  assert.equal(out.length, 1);
  assert.equal(out[0].source, "gateway");
  assert.equal(out[0].tok.in, 7);
});

test("Codex: zwischengespeicherte Eingabe wird von der Eingabe abgezogen", () => {
  caught.length = 0;
  m.meterStart("r5", { ...meta, runtime: "codex" });
  m.meterCodex("r5", "abo", "gpt-x", { input_tokens: 100, cached_input_tokens: 40, output_tokens: 9 });
  const out = m.meterFlush("r5", "fertig");
  const c = out.find((x) => x.source === "codex");
  assert.equal(c.provider, "openai");
  assert.equal(c.tok.in, 60);
  assert.equal(c.tok.cacheRead, 40);
  assert.equal(c.tok.out, 9);
});

test("Lauf wird nach dem Flush vergessen, Runde bleibt abrufbar", () => {
  m.meterStart("r6", { ...meta, round: "census", roundId: "R9" });
  assert.equal(m.meterActive("r6"), true);
  m.meterFlush("r6", "fertig");
  assert.equal(m.meterActive("r6"), false);
  assert.deepEqual(m.roundOf("r6"), { round: "census", roundId: "R9" });
  assert.deepEqual(m.roundOf("unbekannt"), { round: null, roundId: null });
  assert.deepEqual(m.meterFlush("r6", "fertig"), []);
});

test("Einzelaufruf ausserhalb eines Laufs wird sofort geschrieben", () => {
  caught.length = 0;
  const rec = m.meterOneShot({
    runId: "o1",
    node: "n",
    provider: "anthropic",
    runtime: "sdk",
    model: "claude-sonnet-4",
    billing: "api",
    status: "fertig",
    source: "sdk",
    requests: 1,
    tok: { in: 1, out: 1, cacheRead: 0, cacheWrite: 0 },
    tierKnown: true,
    complete: true,
  });
  assert.equal(rec.type, "usage");
  assert.equal(rec.v, 2);
  assert.equal(caught.length, 1);
  const s = m.oneShotFromRequests("claude-sonnet-4", [
    { input_tokens: 2, output_tokens: 3 },
    { input_tokens: 4, output_tokens: 1 },
  ]);
  assert.equal(s.requests, 2);
  assert.equal(s.tok.in, 6);
});

test("Abrechnung: ungültiger Tag und Betrag werden abgelehnt", () => {
  assert.throws(
    () => b.recordBilling({ provider: "anthropic", day: "15.12.2026", amountUsd: 1, source: "manuell" }),
    /JJJJ-MM-TT/,
  );
  assert.throws(
    () => b.recordBilling({ provider: "anthropic", day: "2026-12-01", amountUsd: -1, source: "manuell" }),
    /Betrag/,
  );
});

test("Abrechnung: schreiben, lesen, auflisten", () => {
  assert.equal(b.readBilling("anthropic", "2026-12-01"), null);
  const rec = b.recordBilling({
    provider: "anthropic",
    day: "2026-12-01",
    amountUsd: 1.25,
    source: "manuell",
    note: "Test",
  });
  assert.equal(rec.amountUsd, 1.25);
  assert.equal(b.readBilling("anthropic", "2026-12-01").amountUsd, 1.25);
  assert.equal(b.listBilling().length, 1);
});

test("Abgleich: ohne Abrechnung und ohne Abruf „nicht abgeglichen“, mit Abrechnung gerechnet", async () => {
  const none = await b.reconcileDay("2026-11-01", false);
  assert.equal(none.status, "nicht abgeglichen");
  assert.equal(none.billed, null);
  b.recordBilling({ provider: "anthropic", day: "2026-11-02", amountUsd: 50, source: "manuell" });
  const hit = await b.reconcileDay("2026-11-02", false);
  assert.equal(hit.billed, 50);
  assert.equal(hit.status, "abweichung"); // Mind hat an dem Tag nichts gemessen, die Abrechnung schon
  await assert.rejects(b.reconcileDay("kaputt", false), /JJJJ-MM-TT/);
});
