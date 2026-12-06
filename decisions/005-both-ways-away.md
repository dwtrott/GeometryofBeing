# Creative decision log 005 — Both ways away

Date: 2026-12-05. Inspected main's story and world listings, README, Canon 001, all four previous stories and decisions 002–004. No open pull requests returned. Story 005 is additive.

## Narrative experiment

[The Space Between Two Returns](../stories/005-the-space-between-two-returns.md) develops the second inaccessible circuit already established at the end of Story 001, rather than introducing another separation. The eastern hollow still depends on warmth supplied from outside; the inland hollow uses a local spring. Their shared artwork is a third, externally accessible return. It is neither a merger of their interiors nor a replacement for either.

- **The possibility of nonparticipation.** A rib artificially held open enables an otherwise unavailable meeting at the cost of disrupting an exterior salt-clearing return. The replacement mechanism allows a pending local pressure to be withdrawn or to dissipate without the second arrival. The shared work is not maintained by forcing a fixed rhythm upon the sources.
- **A relationship can cease without its participants ceasing.** The dry interval interrupts the joint work. Both interiors continue independently; no claim is made that the old joint return survived the interruption. The final recurrence grows a new passage and is not a certified resurrection of the previous work.
- **Distinguish output from the ongoing relation that generates it.** A shallow bed can reproduce a recorded joint movement, but its fixed recording fails to adapt to a new shore pressure. Adaptive substitutes remain possible in principle. The example does not prove that only the original interior could produce an equivalent boundary response.
- **A fourth aesthetic practice, provisionally.** A work can be valued for the availability of independent entrances and exits, not just its actual completed movements. Its interruptions need not all be repaired. This is an emerging local practice, not a universal preference or an ethic already agreed upon by the Lattice.
- **Costs remain real.** Repeated unsuccessful offers divert pressure from a useful division. Their frequency decreases during scarcity; the new passage subsequently requires a fresh allocation of some recovered flow.

## Finite meeting score

[Executable witness](../world/meeting-score-001.js): run with Node, no dependencies. Each cavity has states empty, pending 0 and pending 1. Values stand for two boundary contributions and are not internal states or semantic claims. There are nine joint states, four of which enable a meeting. A local offer affects only its own cavity; a release or expiry clears only its own cavity; a meeting consumes both pending contributions, emits the ordered pair indexed by entrance (not by event time), and returns an acknowledgement along each route.

Example local-event linearizations:

| Events in causal order | Common output |
| --- | --- |
| A offers 0; B offers 1; meeting | (0,1) |
| A offers 0; A withdraws; B offers 1; attempted meeting | none |
| A offers 0; A withdraws; B offers 1; A offers 1; meeting | (1,1) |

A release before a meeting at the common bed prevents that contribution from being used. A release afterward cannot undo an event. Propagation latency matters: release means its arrival at the cavity, not the initiating action at the distant hollow. The toy model uses atomic interleaved events at the bed, no assertion about simultaneity in the distributed substrate. Real priority and race behavior, pressure transport, dissipation, and liveness under fair scheduling are not modeled. Feedback is only an acknowledgement in the code; the fiction's changing physical feedback and private dynamics are schematic. The same verification function was executed in JavaScript before its source was committed: 195 passing checks, nine joint states and four enabled joins. The Node wrapper was not separately executed under Node. An initial execution reached its output line but failed because console was unavailable in that execution environment; removing console from the verification function resolved it.

The boundary-path example illustrates many-to-one observation, not an impossibility theorem for interior inference. Neither interior can be directly reenacted from the other through the existing pressure-only routes. No claim is made that neither could ever infer the whole exterior score, or that the combined output is mathematically irreducible to its inputs.

## Continuity and constraints

- The two hollows are already present in Story 001; their gradients are local and finite. No new ability to open an inclination channel without damage is introduced.
- The extinct ancient division remains extinct. The story's useful coastal division is not identified with that original return.
- The rehearsal bed carries the provenance marker introduced in Story 003; it cannot silently replace a live source.
- The two routes communicate by finite-speed pressure and the shared work takes place locally. Story 004's partial-order model is compatible with the meeting's ordinary causal dependencies.
- A pressure can withdraw a physical contribution without establishing a subject's intention. Absence, silence, receipt, readiness, continuation and acknowledgement do not establish consent. No first-person interior report, ego, romantic pair, or human social institution is introduced.
- The final line concerns the physical availability of alternative routes, not a proof of voluntary human-like attachment. The interruption is allowed to remain a real loss rather than being narrated as a work secretly waiting to resume.

The story has been reviewed against the existing canon by its author only. The physical mechanisms are qualitative. The next experiment should change scale and form: a field fragment or speculative natural history about a traveling return encountering an environment in which its ordinary inclinations cannot persist. Examine migration, inheritance, and what survives a change of substrate without turning the civilization into a collection of named individuals.
