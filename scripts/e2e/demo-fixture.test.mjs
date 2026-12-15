// Demo fixture: every function has something to show, and only invented data is in it.
import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const file = join(dirname(fileURLToPath(import.meta.url)), "fixtures", "demo", "state.json");
const raw = readFileSync(file, "utf8");
const st = JSON.parse(raw);
const byId = new Map(st.nodes.map((n) => [n.id, n]));
const parent = (id) => st.edges.find((e) => e.primary && e.to === id)?.from;
const under = (id, root) => {
  for (let cur = id, i = 0; cur && i < 50; cur = parent(cur), i++) if (cur === root) return true;
  return false;
};
const people = st.nodes.filter((n) => n.type === "Person" && !n.remote);

test("map and universe: several branches with sub-topics, a bot and a blocker", () => {
  const branches = st.edges.filter((e) => e.primary && e.from === "owner");
  assert.ok(branches.length >= 5, "at least 5 branches under the owner");
  assert.ok(st.nodes.length >= 60, "at least 60 nodes");
  assert.ok(
    st.nodes.some((n) => n.isBot && n.okNext?.text && n.todos),
    "a bot with next step and to-dos",
  );
  assert.ok(
    st.nodes.some((n) => n.blocker?.text),
    "a blocker",
  );
});

test("quant workbench: quant branch with the four desks, results and decisions", () => {
  for (const id of ["quant", "strategien", "allocation", "live-produkt", "werkstatt-code-daten-ablage"]) {
    assert.ok(byId.has(id), `node ${id}`);
    assert.ok(under(id, "quant"), `${id} under quant`);
  }
  const withBest = st.nodes.filter((n) => under(n.id, "quant") && n.best?.top && n.best.runners?.length);
  assert.ok(withBest.length >= 2, "at least 2 nodes with a best entry and runners");
  assert.ok(
    st.nodes.some((n) => under(n.id, "quant") && n.todos?.pos?.length && n.todos?.neg?.length),
    "to-dos with risks",
  );
  assert.ok(st.decisions.filter((d) => under(d.nodeId, "quant")).length >= 3, "at least 3 decisions");
  assert.ok(st.runs.filter((r) => under(r.nodeId, "quant")).length >= 3, "at least 3 runs");
});

test("connections: people with sectors, closeness, activity, some approved for sharing", () => {
  assert.ok(people.length >= 10, "at least 10 people");
  assert.ok(new Set(people.map((p) => p.connectionSector)).size >= 4, "at least 4 sectors");
  assert.ok(new Set(people.map((p) => p.connectionCloseness)).size >= 3, "at least 3 closeness levels");
  assert.ok(people.filter((p) => p.connectionActivity?.length).length >= 5, "activity on at least 5 people");
  assert.ok(people.filter((p) => p.connectionNow?.text).length >= 3, "current status on at least 3 people");
  assert.ok(people.filter((p) => p.connectionShare === true).length >= 3, "at least 3 approved for sharing");
  assert.ok(st.edges.filter((e) => !e.primary && ["FRIEND", "KENNT"].includes(e.type)).length >= 8, "at least 8 links");
});

test("share and hub: a shared branch and a mirror of a partner's branch", () => {
  assert.ok(
    st.nodes.some((n) => n.sharedAs),
    "a branch shared through the hub",
  );
  const mirrors = st.nodes.filter((n) => n.remote && !n.remote.network);
  assert.ok(mirrors.length >= 1, "a mirror");
  assert.ok(
    mirrors.some((n) => n.remote.msgs?.length && n.remote.files?.length),
    "mirror with messages and files",
  );
});

test("only invented data: no real addresses, no keys, no absolute home paths", () => {
  assert.ok(!/@(?!example\.org)[a-z0-9.-]+\.[a-z]{2,}/i.test(raw), "only example.org addresses");
  assert.ok(!/\/Users\/|\/Volumes\/|sk-ant|api[_-]?key|secret/i.test(raw), "no paths, keys or secrets");
  for (const p of people) assert.match(p.summary + p.title, /[A-Za-zÄÖÜäöüß]/);
});
