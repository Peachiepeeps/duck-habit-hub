const test = require("node:test");
const assert = require("node:assert");
const A = require("../companion-abilities.js");

const seq = (...v) => { let i = 0; return () => v[i++ % v.length]; };
const near = (a, b) => assert.ok(Math.abs(a - b) < 1e-9, `${a} != ${b}`);

test("Para dodge: one roll, credited only in the added band", () => {
  const para = { active: true, affection: 1000 };
  assert.deepStrictEqual(A.rollDodge(0.1, para, () => 0.15), { dodged: true, total: 0.2, creditedToPara: true });
  assert.strictEqual(A.rollDodge(0.1, para, () => 0.05).creditedToPara, false);
  assert.strictEqual(A.rollDodge(0.1, { active: false, affection: 1000 }, () => 0.15).dodged, false);
  assert.strictEqual(A.rollDodge(0.98, para, () => 0.99).total, 1);
});

test("Swift Momentum conditions and rounding", () => {
  assert.strictEqual(A.swiftMomentumBonus(0), 25);
  assert.strictEqual(A.swiftMomentumBonus(1000), 50);
  assert.ok(A.earnsMomentum({ dodged: true, para: true }));
  assert.ok(!A.earnsMomentum({ dodged: true, para: true, counterattack: true }));
  assert.ok(!A.earnsMomentum({ dodged: true, para: true, actionPrevented: true }));
  assert.ok(!A.earnsMomentum({ dodged: true, para: false }));
  assert.strictEqual(A.applyMomentumDamage(11, 25), 14);
  assert.strictEqual(A.applyMomentumDamage(0, 25), 0);
});

test("Nemu sleep: needs damage, never stacks, 1-4 duration, ticks", () => {
  const nemu = { active: true, affection: 0 };
  assert.strictEqual(A.rollSleep({ nemu, positiveDirectDamage: false, alreadyAsleep: false }, () => 0).slept, false);
  assert.strictEqual(A.rollSleep({ nemu, positiveDirectDamage: true, alreadyAsleep: true }, () => 0).slept, false);
  assert.strictEqual(A.rollSleep({ nemu, positiveDirectDamage: true, alreadyAsleep: false }, () => 0.5).slept, false);
  assert.deepStrictEqual(A.rollSleep({ nemu, positiveDirectDamage: true, alreadyAsleep: false }, seq(0.05, 0.99)), { slept: true, duration: 4 });
  assert.deepStrictEqual(A.rollSleep({ nemu, positiveDirectDamage: true, alreadyAsleep: false }, seq(0.05, 0)), { slept: true, duration: 1 });
  assert.deepStrictEqual(A.tickSleep(1), { blocked: true, remaining: 0, wokeUp: true });
  assert.deepStrictEqual(A.tickSleep(0), { blocked: false, remaining: 0, wokeUp: false });
  assert.strictEqual(A.defenseWithNemu(33, { active: true, affection: 1000 }), 37);
});

test("Renji counterattack: HP gate, needs failed dodge, 200% ATK", () => {
  const renji = { active: true, affection: 1000 };
  const base = { renji, hp: 30, maxHp: 100, dodgeFailed: true, directDamaging: true };
  assert.strictEqual(A.rollCounterattack(base, () => 0.29), true);
  assert.strictEqual(A.rollCounterattack(base, () => 0.31), false);
  assert.strictEqual(A.rollCounterattack({ ...base, hp: 31 }, () => 0), false);
  assert.strictEqual(A.rollCounterattack({ ...base, dodgeFailed: false }, () => 0), false);
  assert.strictEqual(A.rollCounterattack({ ...base, directDamaging: false }, () => 0), false);
  assert.strictEqual(A.counterDamage({ calculatedAtk: 21, crit: false }), 42);
  assert.strictEqual(A.counterDamage({ calculatedAtk: 21, crit: true, critMultiplier: 1.5 }), 63);
  assert.strictEqual(A.atkWithRenji(31, renji), 35);
});

test("Mimori regen clamps, emergency recharges only while active", () => {
  assert.strictEqual(A.regenAmount(100, 98, 0), 2);
  assert.strictEqual(A.regenAmount(101, 1, 0), 6);
  assert.strictEqual(A.emergencyAmount(100, 1000), 10);
  assert.deepStrictEqual(A.rechargeAfterBoss({ active: false, ready: false }), { ready: false, notify: false });
  assert.deepStrictEqual(A.rechargeAfterBoss({ active: true, ready: false }), { ready: true, notify: true });
  assert.deepStrictEqual(A.rechargeAfterBoss({ active: true, ready: true }), { ready: true, notify: false });
});

test("Mushi boost and sharing", () => {
  assert.strictEqual(A.mushiBoost(15, 0), 17);
  assert.strictEqual(A.mushiShareAmount({ boostedExp: 17, shiyuCappedBefore: false }), 9);
  assert.strictEqual(A.mushiShareAmount({ boostedExp: 17, shiyuCappedBefore: true }), 17);
  assert.deepStrictEqual(A.distributeMushiShare(10, [], () => 0), { recipient: null, exp: 0, coins: 10 });
  assert.deepStrictEqual(A.distributeMushiShare(10, [{ id: "a", room: 4, mult: 1 }], () => 0), { recipient: "a", exp: 4, coins: 6 });
  assert.deepStrictEqual(A.distributeMushiShare(10, [{ id: "a", room: 0 }], () => 0), { recipient: null, exp: 0, coins: 10 });
});

test("Peepers selection weights and the two-in-a-row rule", () => {
  const w = A.boostWeights(0, []);
  near(w.shiny, 0.05);
  near(w.attack, 0.95 / 12);
  near(Object.values(w).reduce((a, b) => a + b, 0), 1);
  const w2 = A.boostWeights(1000, ["coin", "coin"]);
  assert.ok(!("coin" in w2));
  near(Object.values(w2).reduce((a, b) => a + b, 0), 1);
  assert.ok("coin" in A.boostWeights(0, ["attack", "coin"]));
  assert.ok("coin" in A.boostWeights(0, ["coin"]));
  assert.notStrictEqual(A.selectBoost(0, ["exp", "exp"], () => 0.999999), "exp");
  assert.deepStrictEqual(A.mimicStrength(1000), { half: 10, full: 20 });
});

test("Jackpot: only EXP/Coin boosts roll, levels spill over, overflow converts", () => {
  assert.strictEqual(A.jackpotRolls("attack", () => 0), false);
  assert.strictEqual(A.jackpotRolls("exp", () => 0.009), true);
  assert.strictEqual(A.jackpotRolls("coin", () => 0.011), false);
  const r = A.distributeJackpotLevels({ affection: 0, peepRoom: 30, others: [{ id: "x", room: 10 }, { id: "y", room: 0 }] }, () => 0);
  assert.deepStrictEqual(r.grants, [{ id: "peep", levels: 30 }, { id: "x", levels: 10 }]);
  assert.strictEqual(r.unusedLevels, 10);
  assert.strictEqual(r.overflowCoins, 50000);
  const full = A.distributeJackpotLevels({ affection: 1000, peepRoom: 100, others: [] }, () => 0);
  assert.strictEqual(full.overflowCoins, 0);
  assert.strictEqual(A.jackpotCoinAmount(500), 600000);
  // Real rule: expNeeded(level) = 80 + (level-1)*25 (level 50 = 1305, level 51 = 1330, level 100 = 2555).
  assert.strictEqual(A.carryFraction(652, 1305, 2555), 1276);
  assert.strictEqual(A.carryFraction(1304, 1305, 1330), 1328);
  assert.strictEqual(A.carryFraction(0, 1305, 1330), 0);
});

test("Rotten Egg branch and shared Rare budget", () => {
  near(A.eggBranches(1000, true).friendly, 0.3);
  near(A.eggBranches(1000, false).friendly, 0.5);
  const r = A.applyRareBudget({ rare: [0.10, 0.04], ordinary: [0.70] }, 20);
  near(r.rare[0], 0.2428571428571);
  near(r.rare[1], 0.0971428571428);
  near(r.ordinary[0], 0.5);
  assert.strictEqual(A.applyRareBudget({ rare: [0], ordinary: [0.5] }, 20).delta, 0);
  assert.strictEqual(A.applyRareBudget({ rare: [0.1], ordinary: [0.05] }, 20).delta, 0.05);
});

test("Rare family shares: weight over total, Ghost Girl at 10 of 95", () => {
  const all = Object.keys(A.RARE_FAMILY_WEIGHTS);
  const shares = A.rareFamilyShares(all);
  const sum = Object.values(shares).reduce((a, b) => a + b, 0);
  assert.ok(Math.abs(sum - 1) < 1e-9);
  assert.ok(Math.abs(shares["ghost-girl"] - 10 / 95) < 1e-9);
  assert.ok(Math.abs(shares["plushbun"] - 5 / 95) < 1e-9);
});

test("Rare family shares: unknown families are excluded", () => {
  const shares = A.rareFamilyShares(["ufono", "not-a-family"]);
  assert.deepStrictEqual(Object.keys(shares), ["ufono"]);
  assert.strictEqual(shares.ufono, 1);
});

test("stage rare conversion: rare mass grows by delta, ordinary shrinks by delta", () => {
  const base = { p: .07, a: .05, gb: .05, m: .02, g: .04, b: 0, s: .06, q: .38 };
  const v = 12;
  const c = A.stageRareConversion({ ...base, v });
  near(c.delta, .12);
  const M = (1 - base.p) * (1 - base.a) * (1 - base.gb) * (1 - base.m) * .67;
  const ordinary = M * (1 - base.s) * (1 - base.g);
  const rPlush = M * base.s * (1 - base.g);
  const rare = (base.p + rPlush) * (1 - base.q) + M * base.g;
  const x = c.porcupin + c.plushbun;
  const rareAfter = (base.p + rPlush + 0) * (1 - base.q) + M * base.g
    + (c.porcupin * ordinary + c.plushbun * ordinary) * (1 - base.q) + c.gimmick * ordinary;
  near(rareAfter - rare, c.delta);
  assert.ok(x > 0 && c.gimmick > 0);
});

test("stage rare conversion: cooldown removes gimmicks; no ordinary mass means no bonus", () => {
  const c = A.stageRareConversion({ p: .07, gb: .05, m: .02, g: 0, s: .06, q: 0, v: 10 });
  assert.strictEqual(c.gimmick, 0);
  assert.ok(c.porcupin > 0);
  const none = A.stageRareConversion({ p: 0, g: 0, s: 0, v: 10 });
  assert.strictEqual(none.delta, 0);
});
