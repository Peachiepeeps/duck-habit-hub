const test = require("node:test");
const assert = require("node:assert/strict");
const S = require("../sock-fashion-shared.js");

const copies = ids => Object.fromEntries(ids.map(id => [id, [{ id: `uc-${id}`, familyId: id }]]));

test("non-Miko OCs need owned Universal Clothing that can reach 3 distinct tags", () => {
  assert.equal(S.achievable({}, "peep"), false);
  assert.equal(S.achievable({ universalClothingV311: { copies: copies(["glasses"]) } }, "peep"), false);
  assert.equal(S.achievable({ universalClothingV311: { copies: copies(["big-hoodie"]) } }, "io"), true);
  const criteria = S.generateCriteria({ universalClothingV311: { copies: copies(["glasses", "big-bow"]) } }, "annika");
  assert.equal(new Set(criteria.map(c => c.id)).size, 3);
});

test("unsupported characters and tags in a single slot never qualify", () => {
  const save = { universalClothingV311: { copies: copies(["big-hoodie"]) } };
  assert.equal(S.achievable(save, "momoko"), false);
  // Two dresses are exclusive: bunny (cute,silly,cozy) alone already has 3 tags, so one dress suffices.
  assert.equal(S.achievable({ universalClothingV311: { copies: copies(["glasses"]) }, inventory: { "uclothes-r-bow": 1 } }, "peep"), true);
  assert.equal(S.achievable({ inventory: { "uclothes-r-bow": 1 } }, "peep"), false);
});

test("Miko closet items count, and a universal dress suppresses shirt and bottom tags", () => {
  const save = { characterUnlockedItems: { miko: ["top-hoodie"] }, characterOutfits: { miko: { shirt: "top-hoodie" } } };
  assert.equal(S.achievable(save, "miko"), true);
  assert.ok(S.wornTags(save, "miko").has("sporty"));
  const dressed = { ...save, universalClothingV311: { copies: copies(["maid-outfit"]), loadouts: { miko: { dress: "uc-maid-outfit", extras: [], socks: {} } } } };
  assert.ok(!S.wornTags(dressed, "miko").has("sporty"));
  assert.ok(S.wornTags(dressed, "miko").has("formal"));
});
