// Regenerates fixtures/minimal/state.json from the starter state (synthetic data only, no real data).
// Run: node --import tsx scripts/e2e/make-fixture.ts
import { mkdtempSync, mkdirSync, writeFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const out = join(dirname(fileURLToPath(import.meta.url)), "fixtures", "minimal");
const tmp = mkdtempSync(join(tmpdir(), "mind-fixture-"));
process.env.DECISION_GRAPH_DATA = tmp;
const { starterState } = await import("../../src/core/seed.ts");
const { writeState, readState } = await import("../../src/server/store.ts");

const st = starterState("Test Owner");
const base = st.nodes.length;
for (let i = 0; st.nodes.filter((n: any) => n.type !== "Person" && n.id !== "owner").length < 12; i++) {
  st.nodes.push({
    id: `fixture-${i + 1}`,
    title: `Fixture topic ${i + 1}`,
    type: "topic",
    summary: "Synthetic test node.",
    status: "offen",
    createdAt: "2026-01-01T00:00:00.000Z",
    updatedAt: "2026-01-01T00:00:00.000Z",
  } as any);
}
writeState(st, null);
mkdirSync(out, { recursive: true });
writeFileSync(join(out, "state.json"), JSON.stringify(readState(), null, 2) + "\n");
rmSync(tmp, { recursive: true, force: true });
console.log(`fixture: ${st.nodes.length} nodes (${base} from starter)`);
