/* Duckie Days Update 1 — companion state. Shared by the hub and Duck Quest.
   Stored additively at save.companions; every merge is monotonic so a stale
   whole-save write can never undo an unlock, tap count or affection. */
(function(root){
  "use strict";
  const ROSTER = {
    parapara: { name: "Para-Para", owner: "momoko" },
    nemunemu: { name: "Nemu-Nemu", owner: "momoko" },
    renji:    { name: "Renji",     owner: "momoko" },
    mimori:   { name: "Mimori",    owner: "momoko" },
    mushi:    { name: "Mushi",     owner: "shiyu" },
    peepers:  { name: "Peepers",   owner: "peep" }
  };
  const SIBLING_UNLOCKS = { parapara: "nemunemu", renji: "mimori" };
  const SIBLING_TAP_THRESHOLD = 50;
  const MAX_AFFECTION = 1000;
  const DAILY_TAP_CAP = 25;
  const TIER_STARTS = [0, 250, 500, 750, 1000];
  const PLACEMENTS = ["inventory", "placed"];

  const int = (v, min, max) => Math.min(max, Math.max(min, Math.floor(Number(v)) || 0));
  const isObj = v => v && typeof v === "object" && !Array.isArray(v);

  function localDayKey(ms){
    const d = new Date(ms === undefined ? Date.now() : ms);
    const pad = n => String(n).padStart(2, "0");
    return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
  }

  function blankRecord(id){
    return {
      unlocked: false, unlockedAt: 0, owner: ROSTER[id].owner,
      placement: "inventory", placementUpdatedAt: 0,
      affection: 0, lifetimeTaps: 0, dailyTaps: 0, dailyKey: "",
      gifts: { given: 0 }, flags: {}
    };
  }

  function normalizeRecord(id, raw){
    const base = blankRecord(id);
    if (!isObj(raw)) return base;
    base.unlocked = raw.unlocked === true;
    base.unlockedAt = int(raw.unlockedAt, 0, Number.MAX_SAFE_INTEGER);
    base.placement = PLACEMENTS.includes(raw.placement) ? raw.placement : "inventory";
    base.placementUpdatedAt = int(raw.placementUpdatedAt, 0, Number.MAX_SAFE_INTEGER);
    base.affection = int(raw.affection, 0, MAX_AFFECTION);
    base.lifetimeTaps = int(raw.lifetimeTaps, 0, Number.MAX_SAFE_INTEGER);
    base.dailyKey = typeof raw.dailyKey === "string" ? raw.dailyKey : "";
    base.dailyTaps = int(raw.dailyTaps, 0, DAILY_TAP_CAP);
    base.gifts = { given: int(raw.gifts?.given, 0, Number.MAX_SAFE_INTEGER) };
    base.flags = isObj(raw.flags) ? { ...raw.flags } : {};
    return base;
  }

  // Adds the structure without resetting anything that already exists.
  function ensure(save){
    if (!isObj(save)) return null;
    const current = isObj(save.companions) ? save.companions : {};
    const items = isObj(current.items) ? current.items : {};
    const next = { version: 1, items: {} };
    for (const id of Object.keys(ROSTER)) {
      const fresh = normalizeRecord(id, items[id]);
      // Keep the existing object so records held by callers stay live.
      next.items[id] = isObj(items[id]) ? Object.assign(items[id], fresh) : fresh;
    }
    save.companions = next;
    return next;
  }

  function mergeRecord(id, a, b){
    const x = normalizeRecord(id, a), y = normalizeRecord(id, b);
    const newerPlacement = y.placementUpdatedAt >= x.placementUpdatedAt ? y : x;
    const sameDay = x.dailyKey === y.dailyKey;
    const laterDay = x.dailyKey > y.dailyKey ? x : y;
    const flags = { ...x.flags };
    for (const [k, v] of Object.entries(y.flags)) {
      flags[k] = typeof v === "number" && typeof flags[k] === "number" ? Math.max(flags[k], v) : (flags[k] === true ? true : v);
    }
    if (flags.siblingReunionDone) flags.siblingReunionPending = false;
    return {
      unlocked: x.unlocked || y.unlocked,
      unlockedAt: x.unlockedAt && y.unlockedAt ? Math.min(x.unlockedAt, y.unlockedAt) : (x.unlockedAt || y.unlockedAt),
      owner: ROSTER[id].owner,
      placement: (x.unlocked || y.unlocked) ? newerPlacement.placement : "inventory",
      placementUpdatedAt: Math.max(x.placementUpdatedAt, y.placementUpdatedAt),
      affection: Math.max(x.affection, y.affection),
      lifetimeTaps: Math.max(x.lifetimeTaps, y.lifetimeTaps),
      dailyKey: laterDay.dailyKey,
      dailyTaps: sameDay ? Math.max(x.dailyTaps, y.dailyTaps) : laterDay.dailyTaps,
      gifts: { given: Math.max(x.gifts.given, y.gifts.given) },
      flags
    };
  }

  function merge(a, b){
    const x = isObj(a?.items) ? a.items : {}, y = isObj(b?.items) ? b.items : {};
    const out = { version: 1, items: {} };
    for (const id of Object.keys(ROSTER)) out.items[id] = mergeRecord(id, x[id], y[id]);
    return out;
  }

  function get(save, id){
    if (!ROSTER[id]) return null;
    return ensure(save).items[id];
  }

  function unlock(save, id, now){
    const rec = get(save, id);
    if (!rec) return false;
    if (rec.unlocked) return false;
    rec.unlocked = true;
    rec.unlockedAt = now === undefined ? Date.now() : now;
    return true;
  }

  function tier(affection){
    const a = int(affection, 0, MAX_AFFECTION);
    let t = 0;
    TIER_STARTS.forEach((start, i) => { if (a >= start) t = i; });
    return t;
  }

  function setPlacement(save, id, placement, now){
    const rec = get(save, id);
    if (!rec || !rec.unlocked || !PLACEMENTS.includes(placement)) return false;
    rec.placement = placement;
    rec.placementUpdatedAt = now === undefined ? Date.now() : now;
    return true;
  }

  // One eligible tap. Only taps on a placed companion belong here.
  // Returns { affectionGained, siblingUnlocked } so the UI can fire the reunion once.
  function registerTap(save, id, now){
    const rec = get(save, id);
    const result = { affectionGained: 0, siblingUnlocked: null, siblingReady: null };
    if (!rec || !rec.unlocked || rec.placement !== "placed") return result;
    const key = localDayKey(now);
    if (rec.dailyKey !== key) { rec.dailyKey = key; rec.dailyTaps = 0; }
    rec.lifetimeTaps += 1;
    if (rec.dailyTaps < DAILY_TAP_CAP && rec.affection < MAX_AFFECTION) {
      rec.dailyTaps += 1;
      rec.affection += 1;
      result.affectionGained = 1;
    }
    const sibling = SIBLING_UNLOCKS[id];
    if (sibling && rec.lifetimeTaps >= SIBLING_TAP_THRESHOLD) {
      const sib = get(save, sibling);
      if (!sib.unlocked && !rec.flags.siblingReunionPending) {
        rec.flags.siblingReunionPending = true;
        result.siblingReady = sibling;
      }
    }
    return result;
  }

  // Gift affection: pointsPerGift comes from the item's preference (fav/neu/dis).
  // Returns the affection actually gained after the MAX_AFFECTION clamp.
  function giveGift(save, id, pointsPerGift, quantity){
    const rec = get(save, id);
    if (!rec) return 0;
    const n = int(quantity, 0, Number.MAX_SAFE_INTEGER);
    const before = rec.affection;
    rec.affection = Math.min(MAX_AFFECTION, rec.affection + int(pointsPerGift, 0, MAX_AFFECTION) * n);
    rec.gifts.given += n;
    return rec.affection - before;
  }

  // Called once the sibling reunion finishes; unlocks the sibling exactly once.
  function completeSiblingReunion(save, id, nap, now){
    const sibling = SIBLING_UNLOCKS[id];
    const rec = get(save, id);
    if (!sibling || !rec) return false;
    const unlocked = unlock(save, sibling, now);
    rec.flags.siblingReunionPending = false;
    rec.flags.siblingReunionDone = true;
    if (unlocked && !nap) setPlacement(save, sibling, "placed", now);
    return unlocked;
  }

  // Peepers hide-and-seek (03-Companions.md §3.6). One roll per eligible Peep run.
  // Flags only ever grow (true / larger numbers) so cloud merges cannot undo them.
  const HUNT_CHANCE = 0.05, HUNT_DISCOVERIES = 3;
  function rollPeepersHunt(save, rng){
    const rec = get(save, "peepers");
    if (!rec || rec.unlocked || rec.flags.huntStarted) return false;
    rec.flags.huntRolls = (Number(rec.flags.huntRolls) || 0) + 1;
    if ((rng || Math.random)() < HUNT_CHANCE) { rec.flags.huntStarted = true; return true; }
    return false;
  }
  function huntActive(save){
    const rec = get(save, "peepers");
    return !!rec && !rec.unlocked && rec.flags.huntStarted === true;
  }
  function huntProgress(save){
    return int(get(save, "peepers").flags.huntDiscoveries, 0, HUNT_DISCOVERIES);
  }
  // Returns { count, final } or null when there is no hunt to advance.
  function registerHuntDiscovery(save, now){
    if (!huntActive(save)) return null;
    const rec = get(save, "peepers");
    const count = Math.min(HUNT_DISCOVERIES, huntProgress(save) + 1);
    rec.flags.huntDiscoveries = count;
    const final = count >= HUNT_DISCOVERIES;
    if (final) unlock(save, "peepers", now);
    return { count, final };
  }

  root.DuckieCompanions = {
    ROSTER, MAX_AFFECTION, DAILY_TAP_CAP, SIBLING_TAP_THRESHOLD, TIER_STARTS, HUNT_CHANCE, HUNT_DISCOVERIES,
    rollPeepersHunt, huntActive, huntProgress, registerHuntDiscovery,
    localDayKey, ensure, get, merge, unlock, tier, setPlacement, registerTap, giveGift, completeSiblingReunion
  };
  if (typeof module !== "undefined" && module.exports) module.exports = root.DuckieCompanions;
})(typeof window !== "undefined" ? window : globalThis);
