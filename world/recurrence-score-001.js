// Story 004: finite causal-order witness, not a physical simulation.
// Run with node world/recurrence-score-001.js
"use strict";
const assert = require("node:assert/strict");
const nodes = ["A","B","C","D","E","F"];
const edges = [["A","C"],["A","D"],["B","D"],["C","E"],["D","F"],["E","F"]];
const northern = "ABDCEF", eastern = "ACEBDF";
function orders(prefix=[], left=nodes) {
  if (!left.length) return [prefix.join("")];
  return left.filter(n => edges.every(([a,b]) => b !== n || prefix.includes(a)))
    .flatMap(n => orders([...prefix,n],left.filter(m => m !== n)));
}
const all = orders();
const projection = (s, alphabet) => [...s].filter(x => alphabet.includes(x)).join("");
const before = (s,a,b) => s.indexOf(a) < s.indexOf(b);
assert.equal(all.length,9);
assert.equal(new Set(all).size,9);
assert.ok(all.includes(northern));
assert.ok(all.includes(eastern));
assert.ok(before(northern,"B","E") && before(eastern,"E","B"));
for (const s of all) {
  assert.equal(projection(s,"BD"),"BD");
  assert.equal(projection(s,"CE"),"CE");
}
// Minimal abstract join: each entrance sets one independent readiness bit.
// This demonstrates order-independent combination, not the hydrodynamics.
const high = x => x | 1, low = x => x | 2;
const ready = x => x === 3;
assert.equal(ready(high(0)),false);
assert.equal(ready(low(0)),false);
assert.equal(high(low(0)),low(high(0)));
assert.equal(ready(high(low(0))),true);
console.log(JSON.stringify({linearExtensions:all,northern,eastern,
  localOrders:["BD","CE"],joinReady:true},null,2));
