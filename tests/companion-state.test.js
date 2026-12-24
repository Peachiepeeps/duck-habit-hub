"use strict";
const test = require("node:test");
const assert = require("node:assert");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");
const C = require("../companion-state.js");

const root = path.join(__dirname, "..");

test("tiers start at 0/250/500/750/1000", () => {
  assert.deepStrictEqual([0, 249, 250, 499, 500, 749, 750, 999, 1000].map(C.tier), [0, 0, 1, 1, 2, 2, 3, 3, 4]);
});

test("merge is monotonic: unlock OR, taps and affection take the max", () => {
  const a = C.ensure({});
  C.unlock(a, "parapara");
  const b = C.ensure({});
  C.get(b, "parapara").lifetimeTaps = 7;
  C.get(b, "parapara").affection = 120;
  const merged = C.merge(a.companions, b.companions);
  const rec = merged.items.parapara;
  assert.strictEqual(rec.unlocked, true);
  assert.strictEqual(rec.lifetimeTaps, 7);
  assert.strictEqual(rec.affection, 120);
  const stale = C.merge(merged, C.ensure({}).companions);
  assert.strictEqual(stale.items.parapara.unlocked, true);
});

test("giveGift adds preference points, counts gifts and clamps at max affection", () => {
  const save = C.ensure({});
  C.unlock(save, "parapara");
  assert.strictEqual(C.giveGift(save, "parapara", 5, 2), 10);
  assert.strictEqual(C.get(save, "parapara").affection, 10);
  assert.strictEqual(C.get(save, "parapara").gifts.given, 2);
  C.get(save, "parapara").affection = 998;
  assert.strictEqual(C.giveGift(save, "parapara", 5, 1), 2);
  assert.strictEqual(C.get(save, "parapara").affection, C.MAX_AFFECTION);
  assert.strictEqual(C.giveGift(save, "parapara", 5, 3), 0);
  assert.strictEqual(C.get(save, "parapara").gifts.given, 6);
});

test("daily taps cap at 25 and reset on a new local day; lifetime taps never reset", () => {
  const save = C.ensure({});
  C.unlock(save, "parapara");
  C.setPlacement(save, "parapara", "placed");
  const day1 = new Date(2026, 0, 1, 10).getTime();
  const day2 = new Date(2026, 0, 2, 0, 1).getTime();
  for (let i = 0; i < 30; i++) C.registerTap(save, "parapara", day1);
  assert.strictEqual(C.get(save, "parapara").dailyTaps, 25);
  C.registerTap(save, "parapara", day2);
  assert.strictEqual(C.get(save, "parapara").dailyTaps, 1);
  assert.strictEqual(C.get(save, "parapara").lifetimeTaps >= 26, true);
});

test("sibling reunion fires once at 50 lifetime taps", () => {
  const save = C.ensure({});
  C.unlock(save, "parapara");
  C.setPlacement(save, "parapara", "placed");
  let fired = 0, firedAt = 0;
  for (let i = 0; i < 120; i++) {
    const r = C.registerTap(save, "parapara", new Date(2026, 0, 1 + Math.floor(i / 25), 12).getTime());
    if (r.siblingReady === "nemunemu") { fired++; firedAt = C.get(save, "parapara").lifetimeTaps; }
  }
  assert.strictEqual(fired, 1);
  assert.strictEqual(firedAt, 50);
  assert.strictEqual(C.completeSiblingReunion(save, "parapara", true), true);
  assert.strictEqual(C.completeSiblingReunion(save, "parapara", true), false);
  assert.strictEqual(C.registerTap(save, "parapara", Date.now()).siblingReady, null);
});

function loadScenes(save) {
  const store = { duckHabitHubSave_v1: JSON.stringify(save) };
  const sandbox = {
    console, setTimeout, clearTimeout, setInterval, clearInterval, Math, Date, JSON, CustomEvent: class {},
    localStorage: { getItem: k => (k in store ? store[k] : null), setItem: (k, v) => { store[k] = String(v); } },
    document: { querySelector: () => null, createElement: () => ({ style: {}, classList: { add() {}, remove() {}, toggle() {} }, append() {}, addEventListener() {} }) },
    addEventListener() {}, removeEventListener() {}, dispatchEvent() {},
    setQuestSpriteFrame() {}
  };
  sandbox.window = sandbox;
  sandbox.DuckieCompanions = C;
  vm.createContext(sandbox);
  vm.runInContext(fs.readFileSync(path.join(root, "duck-quest/js/love-interests-v326.js"), "utf8"), sandbox);
  return { api: sandbox.DuckieLoveInterests.parents, read: () => JSON.parse(store.duckHabitHubSave_v1) };
}

function parseTable(md, heading) {
  const start = md.indexOf(heading);
  const rows = [];
  for (const line of md.slice(start).split(/\r?\n/).slice(1)) {
    if (line.startsWith("#")) break;
    const cells = line.split("|").slice(1, -1).map(c => c.trim());
    if (cells.length >= 3 && /^\d+$/.test(cells[0])) rows.push(cells.slice(1));
  }
  return rows;
}

test("parent scripts match the spec verbatim", () => {
  const parents = fs.readFileSync(path.join(root, "docs/duckie-days-update-1/01-Parents.md"), "utf8");
  const comps = fs.readFileSync(path.join(root, "docs/duckie-days-update-1/03-Companions.md"), "utf8");
  const { api } = loadScenes({});
  const expected = {
    "minako-first": "### 3.2", "minako-repeat0": "### 3.3", "minako-repeat1": "### 3.4",
    "osamu-first": "### 3.5", "osamu-repeat0": "### 3.6", "osamu-repeat1": "### 3.7"
  };
  for (const [id, heading] of Object.entries(expected)) {
    const rows = parseTable(parents, heading);
    assert.ok(rows.length >= 4, id);
    assert.deepStrictEqual(Array.from(api.scenes[id].dialogue, d => d.speaker + "|" + d.text), rows.map(r => r[0] + "|" + r[r.length - 1]), id);
  }
  for (const [id, heading] of [["minako-intro", "### 3.1"], ["osamu-intro", "### 3.3 Renji"]]) {
    const rows = parseTable(comps, heading);
    assert.strictEqual(rows.length, 12, id);
    assert.deepStrictEqual(Array.from(api.scenes[id].dialogue, d => d.speaker + "|" + d.text), rows.map(r => r[0].split("/")[0].trim() + "|" + r[r.length - 1]), id);
  }
});

test("first reunion grants duck, outfit, one card, no companion; repeats grant +1 duck/card", () => {
  const { api, read } = loadScenes({});
  assert.strictEqual(api.resolve("minako"), "minako-first");
  api.complete("minako", "first");
  let s = read();
  assert.strictEqual(s.tradingCards.owned["r-love-minako"], 1);
  assert.deepStrictEqual(s.characterUnlockedItems.momoko.slice().sort(), ["dress-minako-yukata", "minako-hairpin", "shoes-minako-sandals"]);
  assert.strictEqual(s.unlockedDucks.includes("minako-duck"), true);
  assert.notStrictEqual(s.loveInterests.osamu && s.loveInterests.osamu.encountered, true);
  assert.notStrictEqual(!!(s.companions && s.companions.items.parapara.unlocked), true);
  api.complete("minako", "repeat");
  s = read();
  assert.strictEqual(s.tradingCards.owned["r-love-minako"], 2);
  assert.strictEqual(s.duckCollectionCounts["minako-duck"], 2);
});

test("repeat scripts alternate and the first repeat is persisted", () => {
  const { api, read } = loadScenes({});
  api.complete("osamu", "first");
  const realRandom = Math.random;
  try {
    Math.random = () => 0.9;
    assert.strictEqual(api.resolve("osamu"), "osamu-repeat1");
    Math.random = () => 0.1;
    assert.strictEqual(api.resolve("osamu"), "osamu-repeat1");
    api.complete("osamu", "repeat");
    assert.strictEqual(api.resolve("osamu"), "osamu-repeat0");
  } finally { Math.random = realRandom; }
  assert.strictEqual(read().loveInterests.osamu.repeatFirst, 1);
});

test("introduction: never before first reunion, unlocks only the companion, does not advance repeats", () => {
  const { api, read } = loadScenes({});
  const realRandom = Math.random;
  try {
    Math.random = () => 0;
    assert.strictEqual(api.resolve("minako"), "minako-first");
    api.complete("minako", "first");
    assert.strictEqual(api.resolve("minako"), "minako-intro");
    const before = read();
    api.complete("minako", "intro");
    const s = read();
    assert.strictEqual(s.companions.items.parapara.unlocked, true);
    assert.strictEqual(s.companions.items.renji.unlocked, false);
    assert.strictEqual(s.tradingCards.owned["r-love-minako"], before.tradingCards.owned["r-love-minako"]);
    assert.strictEqual(s.loveInterests.minako.repeatsCompleted || 0, 0);
    assert.notStrictEqual(api.resolve("minako"), "minako-intro");
  } finally { Math.random = realRandom; }
});

test("Peepers hunt: 5% roll, three discoveries, unlock stays in inventory", () => {
  const S = { companions: {} };
  assert.strictEqual(C.rollPeepersHunt(S, () => 0.9), false);
  assert.strictEqual(C.huntActive(S), false);
  assert.strictEqual(C.registerHuntDiscovery(S), null);
  assert.strictEqual(C.rollPeepersHunt(S, () => 0.04), true);
  assert.strictEqual(C.rollPeepersHunt(S, () => 0.0), false);
  assert.strictEqual(C.huntActive(S), true);
  assert.deepStrictEqual({ ...C.registerHuntDiscovery(S) }, { count: 1, final: false });
  assert.deepStrictEqual({ ...C.registerHuntDiscovery(S) }, { count: 2, final: false });
  assert.strictEqual(C.get(S, "peepers").unlocked, false);
  assert.deepStrictEqual({ ...C.registerHuntDiscovery(S) }, { count: 3, final: true });
  assert.strictEqual(C.get(S, "peepers").unlocked, true);
  assert.strictEqual(C.huntActive(S), false);
  assert.strictEqual(C.registerHuntDiscovery(S), null);
  assert.strictEqual(C.rollPeepersHunt(S, () => 0.0), false);
});
