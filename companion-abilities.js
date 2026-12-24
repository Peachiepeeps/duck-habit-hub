/* Duckie Days Update 1 — companion ability math (04-Combat.md).
   Pure functions only: no DOM, no save access and no combat engine hooks. The
   engine passes in the values it already computed and the rng it already uses,
   so every rule stays testable and nothing is rolled twice. */
(function(root){
  "use strict";
  const TIER_STARTS = [0, 250, 500, 750, 1000];
  const tierIndex = affection => {
    const a = Math.max(0, Number(affection) || 0);
    let t = 0;
    TIER_STARTS.forEach((s, i) => { if (a >= s) t = i; });
    return t;
  };
  const pick = (table, affection) => table[tierIndex(affection)];

  const TABLES = {
    speedBoostDodgePoints: [5, 6, 7, 8, 10],
    swiftMomentumPct: [25, 30, 35, 40, 50],
    nemuDefPct: [5, 6, 7, 8, 10],
    nemuSleepChance: [10, 12, 14, 16, 20],
    renjiAtkPct: [5, 6, 7, 8, 10],
    renjiCounterChance: [15, 18, 21, 24, 30],
    mimoriRegenPct: [5, 6, 7, 8, 10],
    mimoriEmergencyPct: [5, 6, 7, 8, 10],
    mushiExpPct: [10, 12, 14, 16, 20],
    peepersPct: [10, 12, 14, 16, 20],
    peepersShinyWeight: [5, 5.75, 6.5, 7.25, 8],
    jackpotLevels: [50, 60, 70, 85, 100],
    jackpotCoins: [250000, 400000, 600000, 800000, 1000000]
  };

  const BOOSTS = ["attack", "defense", "maxHp", "dodge", "critChance", "critDamage",
    "regeneration", "exp", "coin", "loot", "shiny", "rare", "mimic"];
  const JACKPOT_CHANCE = 0.01;
  const JACKPOT_BOOSTS = ["exp", "coin"];
  const SLEEP_MIN = 1, SLEEP_MAX = 4;
  const COUNTER_HP_RATIO = 0.3;
  const COUNTER_MULTIPLIER = 2;

  const ceilMul = (value, pct) => Math.ceil(Number(value) * (1 + pct / 100) - 1e-9);
  const clamp01 = v => Math.min(1, Math.max(0, v));

  // --- Momoko -------------------------------------------------------------
  // One combined dodge roll. The caller's existing chance is `base` (0..1).
  function rollDodge(base, parapara, rng){
    const bonus = parapara.active ? pick(TABLES.speedBoostDodgePoints, parapara.affection) / 100 : 0;
    const total = clamp01(base + bonus);
    const roll = rng();
    const dodged = roll < total;
    return { dodged, total, creditedToPara: dodged && bonus > 0 && roll >= clamp01(base) };
  }

  const swiftMomentumBonus = affection => pick(TABLES.swiftMomentumPct, affection);

  // Swift Momentum is only earned by a real, qualifying dodge.
  function earnsMomentum({ dodged, para, actionPrevented, ongoingStatus, counterattack }){
    return !!(dodged && para && !actionPrevented && !ongoingStatus && !counterattack);
  }

  function applyMomentumDamage(damage, pct){
    return damage > 0 ? Math.ceil(damage * (1 + pct / 100) - 1e-9) : damage;
  }

  function defenseWithNemu(def, nemu){
    return nemu.active ? ceilMul(def, pick(TABLES.nemuDefPct, nemu.affection)) : def;
  }

  // Sleep needs positive direct damage; a sleeping enemy never stacks or refreshes.
  function rollSleep({ nemu, positiveDirectDamage, alreadyAsleep }, rng){
    if (!nemu.active || !positiveDirectDamage || alreadyAsleep) return { slept: false, duration: 0 };
    const chance = pick(TABLES.nemuSleepChance, nemu.affection) / 100;
    if (!(rng() < chance)) return { slept: false, duration: 0 };
    const duration = SLEEP_MIN + Math.min(SLEEP_MAX - SLEEP_MIN, Math.floor(rng() * (SLEEP_MAX - SLEEP_MIN + 1)));
    return { slept: true, duration };
  }

  // Each blocked enemy opportunity uses one unit; the triggering attack does not.
  function tickSleep(remaining){
    const left = Math.max(0, remaining - 1);
    return { blocked: remaining > 0, remaining: left, wokeUp: remaining > 0 && left === 0 };
  }

  const atkWithRenji = (atk, renji) => renji.active ? ceilMul(atk, pick(TABLES.renjiAtkPct, renji.affection)) : atk;

  function rollCounterattack({ renji, hp, maxHp, dodgeFailed, directDamaging }, rng){
    if (!renji.active || !dodgeFailed || !directDamaging) return false;
    if (!(hp > 0) || hp > maxHp * COUNTER_HP_RATIO) return false;
    return rng() < pick(TABLES.renjiCounterChance, renji.affection) / 100;
  }

  // Ignores enemy DEF/guard; Renji's ATK boost is already inside `calculatedAtk`.
  function counterDamage({ calculatedAtk, crit, critMultiplier, generalModifier }){
    const base = calculatedAtk * COUNTER_MULTIPLIER * (generalModifier || 1);
    return Math.max(1, Math.ceil(base * (crit ? critMultiplier : 1) - 1e-9));
  }

  function regenAmount(maxHp, hp, affection){
    const want = Math.ceil(maxHp * pick(TABLES.mimoriRegenPct, affection) / 100 - 1e-9);
    return Math.max(0, Math.min(want, maxHp - hp));
  }

  function emergencyAmount(maxHp, affection){
    return Math.max(1, Math.ceil(maxHp * pick(TABLES.mimoriEmergencyPct, affection) / 100 - 1e-9));
  }

  // Boss recharge only counts while Mimori is active.
  function rechargeAfterBoss({ active, ready }){
    return { ready: active ? true : ready, notify: !!(active && !ready) };
  }

  // --- Mushi --------------------------------------------------------------
  const mushiBoost = (exp, affection) => ceilMul(exp, pick(TABLES.mushiExpPct, affection));

  // Pre-award cap state decides 50% (below cap) vs 100% (already capped).
  function mushiShareAmount({ boostedExp, shiyuCappedBefore }){
    return shiyuCappedBefore ? boostedExp : Math.ceil(boostedExp * 0.5 - 1e-9);
  }

  // recipients: [{id, needed(room before cap), mult}]
  function distributeMushiShare(amount, recipients, rng){
    const eligible = recipients.filter(r => r.room > 0);
    if (!eligible.length) return { recipient: null, exp: 0, coins: amount };
    const r = eligible[Math.floor(rng() * eligible.length)];
    const modified = Math.ceil(amount * (r.mult || 1) - 1e-9);
    const exp = Math.min(modified, r.room);
    return { recipient: r.id, exp, coins: modified - exp };
  }

  // --- Peepers ------------------------------------------------------------
  // history: identities of previous actual selections, most recent last.
  function boostWeights(affection, history){
    const shiny = pick(TABLES.peepersShinyWeight, affection);
    const rest = (100 - shiny) / (BOOSTS.length - 1);
    const n = history.length;
    const barred = n >= 2 && history[n - 1] === history[n - 2] ? history[n - 1] : null;
    const weights = {};
    for (const b of BOOSTS) if (b !== barred) weights[b] = b === "shiny" ? shiny : rest;
    const total = Object.values(weights).reduce((a, b) => a + b, 0);
    for (const b of Object.keys(weights)) weights[b] /= total;
    return weights;
  }

  function selectBoost(affection, history, rng){
    const weights = boostWeights(affection, history);
    let roll = rng();
    let last = null;
    for (const b of BOOSTS) {
      if (!(b in weights)) continue;
      last = b;
      if (roll < weights[b]) return b;
      roll -= weights[b];
    }
    return last;
  }

  const peepersStrength = affection => pick(TABLES.peepersPct, affection);
  const mimicStrength = affection => {
    const v = peepersStrength(affection);
    return { half: v / 2, full: v };
  };

  function jackpotRolls(boost, rng){
    return JACKPOT_BOOSTS.includes(boost) && rng() < JACKPOT_CHANCE;
  }

  // players: [{id, room(levels that fit)}] excluding Peep. Peep goes first.
  function distributeJackpotLevels({ affection, peepRoom, others }, rng){
    const total = pick(TABLES.jackpotLevels, affection);
    const grants = [];
    let left = total;
    const give = (id, room) => {
      const n = Math.min(left, Math.max(0, room));
      if (n > 0) { grants.push({ id, levels: n }); left -= n; }
    };
    give("peep", peepRoom);
    const pool = others.filter(o => o.room > 0).slice();
    while (left > 0 && pool.length) {
      const i = Math.floor(rng() * pool.length);
      const [o] = pool.splice(i, 1);
      give(o.id, o.room);
    }
    const coins = left > 0
      ? Math.ceil(pick(TABLES.jackpotCoins, affection) * left / total - 1e-9)
      : 0;
    return { total, grants, unusedLevels: left, overflowCoins: coins };
  }

  const jackpotCoinAmount = affection => pick(TABLES.jackpotCoins, affection);

  // Keeps fractional progress through a level-up; never grants an extra level.
  function carryFraction(oldExp, oldNeed, newNeed){
    if (!(oldNeed > 0) || !(newNeed > 0)) return 0;
    return Math.min(newNeed - 1, Math.floor((oldExp / oldNeed) * newNeed));
  }

  // --- Encounter probability helpers ---------------------------------------
  // Rotten Egg: friendly branch gives up v points to the non-shiny battle branch.
  function eggBranches(affection, boosted){
    const v = boosted ? peepersStrength(affection) : 0;
    const friendly = (50 - v) / 100;
    return { friendly, battleEnd: 0.94, shinyEggEnd: 0.97, battleStart: friendly };
  }

  // One shared additive budget: rare masses grow, replaceable ordinary mass shrinks.
  function applyRareBudget({ rare, ordinary }, vPoints){
    const R = rare.reduce((a, b) => a + b, 0);
    const O = ordinary.reduce((a, b) => a + b, 0);
    if (!(R > 0) || !(O > 0)) return { rare: rare.slice(), ordinary: ordinary.slice(), delta: 0 };
    const delta = Math.min(vPoints / 100, O, 1 - R);
    return {
      rare: rare.map(r => r + delta * r / R),
      ordinary: ordinary.map(o => o - delta * o / O),
      delta
    };
  }

  // Stage encounter slot: converts an ordinary single-enemy result into a rare
  // outcome so that, in the FINAL plan, rare mass grows by delta and ordinary
  // mass shrinks by delta (spec 5.3). Inputs are per-slot probabilities:
  //   p porcupin bypass, a angel pre-roll, gb gift-box pre-roll, m mystery chest,
  //   g effective gimmick rate (0 while on cooldown or no eligible gimmick),
  //   b wonder bonus, s plushbun share, q chance a later plan overwrite turns an
  //   enemy slot back into an ordinary enemy, single = share of non-mystery
  //   rolls that are a single enemy.
  // TODO VERIFY: single = 0.67 is a placeholder; no source found in 04-Combat.md or gimmick-encounters-v288.js.
  function stageRareConversion({ p, a = 0, gb = 0, m = 0, g = 0, b = 0, s = 0, q = 0, single = 0.67, v }){
    const M = (1 - p) * (1 - a) * (1 - gb) * (1 - m) * single;
    const rPorc = p, rPlush = M * s * (1 - g) * (1 - b), rGim = M * g;
    const ordinary = M * (1 - s) * (1 - g) * (1 - b);
    const Rf = rGim + (rPorc + rPlush) * (1 - q);
    const Of = ordinary + (rPorc + rPlush) * q;
    const none = { porcupin: 0, plushbun: 0, gimmick: 0, delta: 0 };
    if (!(Rf > 0) || !(Of > 0) || !(ordinary > 0)) return none;
    const delta = Math.min(v / 100, Of, 1 - Rf);
    if (!(delta > 0)) return none;
    const k = delta / Rf / ordinary;
    let out = { porcupin: rPorc * k, plushbun: rPlush * k, gimmick: rGim * k };
    const total = out.porcupin + out.plushbun + out.gimmick;
    if (total > 1) out = { porcupin: out.porcupin / total, plushbun: out.plushbun / total, gimmick: out.gimmick / total };
    return { ...out, delta };
  }

  // Per-family card-chance weights for the Rare baseline (user-confirmed, total 95).
  // Plushbun is estimated; Pippa, Rotten Egg, and Quackers use the default 8.
  const RARE_FAMILY_WEIGHTS = {
    porcupin: 2,
    plushbun: 5,
    ufono: 6,
    "lucky-cat": 8,
    "ghost-girl": 10,
    pippa: 8,
    "artist-friend": 8,
    "angy-duck": 8,
    quackers: 8,
    "rotten-egg": 8,
    "sock-gremlin": 12,
    bownny: 12
  };

  // Each eligible family's share of the rare mass: weight / total weight.
  function rareFamilyShares(families) {
    const list = families.filter((f) => RARE_FAMILY_WEIGHTS[f] > 0);
    const total = list.reduce((sum, f) => sum + RARE_FAMILY_WEIGHTS[f], 0);
    const shares = {};
    for (const f of list) shares[f] = RARE_FAMILY_WEIGHTS[f] / total;
    return shares;
  }

  const api = {
    stageRareConversion,
    TABLES, BOOSTS, JACKPOT_CHANCE, tierIndex, pick,
    rollDodge, swiftMomentumBonus, earnsMomentum, applyMomentumDamage,
    defenseWithNemu, rollSleep, tickSleep, atkWithRenji, rollCounterattack, counterDamage,
    regenAmount, emergencyAmount, rechargeAfterBoss,
    mushiBoost, mushiShareAmount, distributeMushiShare,
    boostWeights, selectBoost, peepersStrength, mimicStrength, jackpotRolls,
    distributeJackpotLevels, jackpotCoinAmount, carryFraction, eggBranches, applyRareBudget,
    RARE_FAMILY_WEIGHTS, rareFamilyShares
  };
  root.DuckieCompanionAbilities = api;
  if (typeof module !== "undefined" && module.exports) module.exports = api;
})(typeof window !== "undefined" ? window : globalThis);
