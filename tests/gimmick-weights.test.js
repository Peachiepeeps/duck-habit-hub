"use strict";
const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");

const root = path.join(__dirname, "..");
const src = fs.readFileSync(path.join(root, "duck-quest/js/gimmick-encounters-v288.js"), "utf8");
const start = src.indexOf("function pickWeighted(");
const end = src.indexOf("function rollGimmickEncounter(");
const sandbox = { Math, pick: pool => pool[0] };
vm.createContext(sandbox);
vm.runInContext(`${src.slice(start, end)}\nthis.pickWeighted = pickWeighted;`, sandbox);
const pickWeighted = sandbox.pickWeighted;

const seq = (...v) => { let i = 0; return () => v[i++ % v.length]; };

function withRandom(values, fn) {
  const real = Math.random;
  Math.random = seq(...values);
  try { return fn(); } finally { Math.random = real; }
}

test("no weights map falls back to the uniform pick", () => {
  assert.equal(pickWeighted(["a", "b"], undefined), "a");
});

test("weighted roll selects proportionally to weight", () => {
  const pool = ["a", "b", "c"];
  const weights = { a: 1, b: 3, c: 1 };
  assert.equal(withRandom([0.0], () => pickWeighted(pool, weights)), "a");
  assert.equal(withRandom([0.25], () => pickWeighted(pool, weights)), "b");
  assert.equal(withRandom([0.8], () => pickWeighted(pool, weights)), "c");
});

test("families without a positive weight are never selected", () => {
  const pool = ["a", "b", "c"];
  const weights = { a: 0, b: 2 };
  assert.equal(withRandom([0.0], () => pickWeighted(pool, weights)), "b");
  assert.equal(withRandom([0.99], () => pickWeighted(pool, weights)), "b");
});

test("returns null when no family in the pool has a usable weight", () => {
  assert.equal(pickWeighted(["a", "b"], { c: 5 }), null);
  assert.equal(pickWeighted(["a"], { a: 0 }), null);
});
