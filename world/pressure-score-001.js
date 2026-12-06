// Run: node world/pressure-score-001.js
// A toy witness to Story 003's observation and actuation distinction.
const assert = require("node:assert/strict");
const A = [1, 0, 2], B = [0, 2, 1];
const ab = B[A[0]], ba = A[B[0]];
const emit = x => x === 1 || x === 2 ? "101" : "000";
assert.notEqual(ab, ba);
assert.equal(emit(ab), emit(ba));
const oldOpen = word => word === "101";
const liveOpen = (word, ready, provenance) =>
  word === "101" && ready && provenance === "direct";
const bedPrepare = (word, provenance) =>
  word === "101" && provenance === "replay";
assert.equal(oldOpen("101"), true);
assert.equal(liveOpen("101", true, "direct"), true);
assert.equal(liveOpen("101", false, "direct"), false);
assert.equal(liveOpen("000", true, "direct"), false);
assert.equal(liveOpen("101", true, "replay"), false);
assert.equal(liveOpen("101", true, "unknown"), false);
assert.equal(bedPrepare("101", "replay"), true);
assert.equal(bedPrepare("101", "direct"), false);
console.log(JSON.stringify({ab, ba, sharedEmission: emit(ab),
  mistakenOpening: oldOpen("101") && !liveOpen("101", false, "direct"),
  replayPreparesWithoutOpening: bedPrepare("101", "replay") && !liveOpen("101", true, "replay")}, null, 2));
