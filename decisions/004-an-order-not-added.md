# Creative decision log 004 — An order not added

Date: 2026-12-05. Inspected the main-branch directory listings, README, Canon 001, Decision 002, Decision 003 and Story 003 before writing. The story directory contained 001–003 and no open pull requests were returned. This is an additive supplement.

## Narrative experiment

[The Order of the Rain](../stories/004-the-order-of-the-rain.md) is the first deliberately nonlinear story. It follows the development of rehearsal beds in Story 003, including the preliminary deposit that distinguishes a replay from a wall-originating signal. Nothing new is asserted about the protected hollow.

| Decision | Consequence | Status |
|---|---|---|
| Two geographically separated receiving beds with disjoint actuation paths | The same dispatched pattern arrives in different local causal positions. | Local event |
| Two explicit reading orders | The reader encounters the high-stone opening first or the eastern enclosure first, with neither ordering privileged by the record. | Literary form |
| Causal memory retains local dependencies but not an invented total chronology | The composite account can remain faithful without deciding which unrelated event occurred first. | Canon extension |
| Independent readiness conditions at a common bed | A joint artwork combines the local histories without depending on their traversal order. | Local mechanism |
| A third aesthetic practice | Beauty can consist of bringing together established relations while deliberately leaving unsupported relations unmade. | Emerging tradition, not universal |

## Causal witness

Events and direct dependencies (arrows mean physical or narrative prerequisite, not clock readings):

```mermaid
graph LR
 A[Replay dispatch] --> C[Eastern receipt]
 A --> D[Northern receipt]
 B[Northern opening] --> D
 C --> E[Eastern enclosure]
 D --> F[Common bed]
 E --> F
```

B is not required to follow A; the narrative orders both begin with A as a literary anchor. The rain is an environmental driver shared by several events but does not supply an observed ordering of B and E. D and E send slow currents after their respective changes; F receives both. Cross-branch relations absent from the graph are not inferred from the absence of a drawn edge alone: the author-side model specifically assumes no cross-branch causal path before F and no independent timing record in the available traces.

Northern reading ABDCEF, eastern reading ACEBDF. Both preserve BD and CE as local projections, but reverse the order of B and E. Exhaustive enumeration gives nine linear extensions: ABCDEF, ABCEDF, ABDCEF, ACBDEF, ACBEDF, ACEBDF, BACDEF, BACEDF, BADCEF. These are possibilities in the coarse model, NOT nine equally probable physical chronologies. A richer record or a physical propagation model could narrow them.

[Executable recurrence score](../world/recurrence-score-001.js) implements the six-event graph and a two-bit abstract join. The latter is a separate, intentionally simple state model: each entrance establishes its own readiness bit, neither alone enables the common return, and their operations commute. This is not a claim that all Lattice transformations commute. An equivalent JavaScript execution checked all 27 predicates successfully, including both reading orders and all nine local projections. The exact checked-in Node script was not separately executed under Node in this run.

## Continuity and limitations

- Physical duration and causal order still exist. Missing chronology in a record is an epistemic limitation, not evidence of time travel, physical indeterminacy, or the nonexistence of a coordinate time.
- The two readings are editorial linear extensions, not complete transcripts of what each region experienced. The northern region participates in B and D, the eastern in C and E; F makes the two relations available for limited reenactment. The reader can see both without becoming an in-world omniscient narrator.
- The shallow reenactments are marked as such and stopped before unqualified records are propagated. Their common bed is physically fed by both slow currents. Neither original pressure nor rain is recovered in full.
- No new privileged access to the hollow, resurrection of the ancient division, human-shaped character, or universal timekeeper is introduced.
- The common bed is a new arrangement downstream of the existing rehearsal technology; it does not replace the work at the cold recess. Its mechanism and costs are schematic: it uses existing flows and mineral changes, without quantified transport or maintenance.
- The two orders differ in emphasis more than plot. This is a small literary prototype and has not been tested with independent readers.

## Next concrete experiment

Explore a return that can be sustained only by two opaque interiors. Each contributes a pressure that the other can use but cannot reenact. Let a shared artwork be composed through a reciprocal interface without either side possessing a full score. Test the difference between coordinated success, mutual understanding and attachment. Avoid treating pressure as evidence of consent or making every new development revolve around the original hollow.
