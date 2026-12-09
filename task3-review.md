# Task 3 outline and relationship review

## Decisions

- **Canopy grouping:** Adaptive Calendar Scheduler and Medi-Scribe are the approved Canopy projects, in that order. Keep the A100 benchmark out of the Canopy.
- **A100 parent and placement:** Show the A100 benchmark once, as a child in the lower HPC branch. Represent that parent/child hierarchy through the outline itself; the current edge kinds (`led_to`, `concept`, and `parallel`) describe relationships and do not encode containment. Do not add or imply a causal edge to express the hierarchy. The exact HPC parent node and any separate edge between them remain `TODO` until checked against the Task 3 records.
- **MISSA containment:** Keep MISSA as the bottom trunk, with its approved MISSA records nested beneath it and collapsed by default (except for the trunk/root label). Represent containment through the outline structure, not an edge.
- **Primary listing:** List each node once in its primary outline location. Use approved relationships only for cross-links to that listing; do not duplicate a node to show another context.
- **Other branch groupings:** Retain the outline groupings already specified in `design.md`; do not infer additional parents, containment, or chronology from absent records.

## Approval and evidence status

The design brief records the Canopy membership, lower-HPC placement, and MISSA trunk structure as approved decisions. The source records `task3-nodes.yaml` and `task3-edges.yaml` were not present in this checkout when this review was prepared. Therefore the individual node inventory, edge IDs, edge endpoints, and each edge's `approved` value could not be checked here. Confirm them against the supplied records before using any relationship as a public cross-link; unknown details remain `TODO`.

## Outline

```text
CANOPY
  Adaptive Calendar Scheduler
  Medi-Scribe

OLDER EXPERIENCES / ROOTS
  ...
  HPC branch
    A100 benchmark

MISSA TRUNK [bottom; collapsed by default]
  Approved MISSA records [nested; collapsed]
```

The ellipsis and `HPC branch` label show outline structure only; they do not assert an unverified node title, edge, or date. Replace them with the corresponding approved node labels after the Task 3 records are available.
