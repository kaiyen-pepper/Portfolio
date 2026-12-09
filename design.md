# Portfolio design brief

## 1. Conflicts and decisions needed

The supplied files agree on the exact headline. They conflict on Canopy placement, and the original brief and attached style guide differ on heading type. Your latest decisions resolve both conflicts.

| Conflict | Sources | Resolution |
|---|---|---|
| Canopy proof order vs newest-first chronology | Earlier `positioning.md` / `project-plan.md` wording grouped A100 with the Canopy proof points. | **Resolved by user:** keep A100 only on the lower HPC branch. The Canopy contains Scheduler and Medi-Scribe, newest first; preserve A100 as a recruiter proof point in its lower-branch location. |
| Heading family | Original user brief asks for serif headings; attached `DESIGN.md` specifies Poppins display headings. | **Resolved by user:** use Poppins headings, following the style guide. |
| Headline | `positioning.md` and `project-plan.md` both specify “Verify the work, not just the person.” | No conflict. Use verbatim. |
| Canopy membership | Earlier planning copy grouped A100 with the Canopy proof points. | Canopy contains Adaptive Calendar Scheduler and Medi-Scribe; A100 stays on the lower HPC branch. |
| Slot content fields | `project-plan.md` defines a broader node model; `content-schema.md` permits `title`, `one_line`, `status`, `result`, `source`, and `permissions`. | **Resolved by user:** public content slots use only the six content-schema fields. `permissions` is internal and hidden, leaving five renderable fields. No other node-model field supplies copy. |

Approved relationship records are available in `task3-edges.yaml`; render only edges whose `approved` value is `yes`. Pending and rejected edges stay out of the public view. The fixed headline is sourced from `positioning.md`, as explicitly required by the original brief. Static interface labels are control text, not node content slots. Edge `label` is relationship metadata, not node copy; it may appear only with an approved edge. `basis` is review evidence and stays internal.

## 2. Design principles

1. **Evidence leads.** Every project claim is traceable to a supplied source; unknowns remain TODO.
2. **The first screen is legible in seconds.** Headline, two project cards, status, and result are visible without hunting.
3. **A calm page still has hierarchy.** Warm canvas, one accent, clear type scale, and generous whitespace guide attention without decorative noise.
4. **Relationships are understandable without a graph.** Approved edges use the edge schema’s distinct visual treatments, with an equivalent plain-list view that lists each node once.
5. **Disclosure is user-controlled.** Branch details collapse by default where specified; expand controls work with keyboard and one thumb.
6. **Status and evidence are explicit.** Shipped, in-development, and planned labels are textual; pending is a valid visible result.
7. **Privacy is structural.** Internal permissions never render. Content must pass permissions and source checks before publication.

## 3. First screen: desktop and mobile

Approved direction: **editorial stack**. Use the headline verbatim. Dynamic node content comes only from `title`, `one_line`, `status`, `result`, and `source`; permissions never appear.

### Desktop text wireframe

```text
[Static site identity / nav controls]

Verify the work, not just the person.

CANOPY
[Adaptive Calendar Scheduler]
  [one_line] [status] [result: pending] [source]
[Medi-Scribe]
  [one_line] [status] [result: pending or sourced number] [source]

[Static expand branches control]
```

### Mobile text wireframe

```text
[Static site identity / menu control]
Verify the work, not just the person.

CANOPY
[Adaptive Calendar Scheduler]
  [one_line] [status] [result] [source]
[Medi-Scribe]
  [one_line] [status] [result] [source]
[Branches collapsed; one-thumb expand control]
```

### Content slots in order

| Order | Slot | Source |
|---|---|---|
| 1 | Headline | `positioning.md` headline, verbatim (explicitly required) |
| 2 | Canopy node title | `title` |
| 3 | Canopy summary | `one_line` |
| 4 | Status | `status` |
| 5 | Result | `result` (number or `pending`) |
| 6 | Evidence link/label | `source` |

The editorial stack is two full-width, sharp-corner cards in one vertical column beneath the headline. This is the approved first-screen layout. Fixed navigation and disclosure labels are interface controls, not project-content slots. No intro, eyebrow, or personal bio slot is added.

The Canopy order is Scheduler, then Medi-Scribe. A100 remains a lower-branch HPC node and is not duplicated in the Canopy. Medi-Scribe and Scheduler must not show deployment or HIPAA-compliant claims; Scheduler's result is `pending`. Any numeric result must link to its source.

## 4. Full-page layout

```text
HEADER / NAV [visible; static controls]

CANOPY [visible at top; newest projects]
  Headline: “Verify the work, not just the person.”
  Adaptive Calendar Scheduler [visible; title / one_line / status / result / source]
  Medi-Scribe [visible; title / one_line / status / result / source]

BRANCHES [middle; collapsed by default; initially hidden]
  TARS sequence branch [collapsed; primary listing]
    TARS Robot – Real-Time Voice AI [not in Canopy; one primary listing]
    Medi-Scribe [cross-link to Canopy listing]
    Adaptive Calendar Scheduler [cross-link to Canopy listing]
  HPC branch [collapsed]
    HPC Student Assistant
      TARS Robot – Real-Time Voice AI [cross-link to TARS branch listing; project from this role]
      HPC documentation pipeline and public guides
      A100 benchmarking methodology correction
  Render only edge records with approved: yes
  led_to: solid directional connector
  concept: dashed, non-directional/shared-idea connector
  parallel: paired/grouped connector; independent examples, no causation
  Edge label [visible only for approved edge; sourced from edge.label]
  from/to ids [navigation targets, not displayed as prose]
  Pending/no edges remain invisible
  Expanded node content uses only title / one_line / status / result / source

OLDER EXPERIENCES / ROOTS [continue downward in newest-first order]
  Unique node list; an edge may link to a node already listed
  TARS placement follows approved edges and verified ordering data

MISSA TRUNK [at bottom, as explicitly requested; collapsed initially]
  Approved MISSA node records [collapsed except section/root label]
  Child content uses only title / one_line / status / result / source

THESIS LINE [ending section; wording explicitly deferred]
  TODO — add only after user supplies or approves wording; not sourced from node fields

FOOTER [static interface controls]
```

The initial view shows the header/navigation, headline, and Canopy projects with their approved card fields. All older experience branches, including the TARS and HPC branches and the MISSA trunk, start collapsed; expand controls reveal their nested outline. TARS appears once in the TARS sequence branch; the HPC Student Assistant group links to that same entry and identifies TARS as a project from that role. Its approved sequence edges connect it to the Canopy listings for Medi-Scribe and Scheduler. Cross-links point to primary listings rather than duplicating nodes. A100 stays nested under HPC Student Assistant in the lower HPC branch, outside the Canopy. The MISSA trunk remains at the bottom. Use only approved relationships and the plain-list grouping in `task3-review.md`; do not infer extra edges. Order nodes newest-first only where verified chronology supports that order; never infer placement from dates marked TODO. Do not render `dates` or other fields absent from `content-schema.md` as public content slots. The ending thesis wording is explicitly deferred and remains TODO until supplied/approved.

## 5. Node card anatomy

The content schema lists six fields; only five are renderable. Other fields from the broader planning model do not provide public slot content under the latest instruction.

| Schema field | Collapsed card | Expanded card | Hidden / rule |
|---|---|---|---|
| `title` | Visible | Visible | — |
| `one_line` | Visible | Visible | Unknown values stay TODO in drafts; validator rejects TODO at deploy. |
| `status` | Visible text: Shipped / In development / Planned | Same | Do not rely on color alone. |
| `result` | Always visible: number or `pending` | Same | Never blank. Scheduler stays `pending`. |
| `source` | Visible source link/label for every number | Adjacent evidence link/reference | Every number must show or link its source. |
| `permissions` | — | — | Internal only; never rendered or exposed in public page data. Used only as a publication gate. |

Display status and result separately, for example: `In development · Result: pending`. Do not place a “deployed” badge on Medi-Scribe or Scheduler. Do not label Medi-Scribe HIPAA-compliant. The Scheduler result stays `pending` until verified. Status colors supplement the textual label.

## 6. Case-study page template (one MDX per node)

Each node has one MDX case study. The template uses only content-schema fields for node content. Diagrams are visual artifacts, not additional text fields; their captions/labels must be derived from approved `title`, `one_line`, or `source` content, or omitted.

| Order | Section | Field(s) | Notes / diagram placement |
|---|---|---|---|
| 1 | Title | `title` | Page heading. |
| 2 | At a glance | `one_line`, `status`, `result`, `source` | Result is a number or pending; every number links to source. |
| 3 | Diagram, if supported by approved source | `source` | Place after at-a-glance. No new narrative caption slot; use a source link or omit. |
| 4 | Evidence | `source` | Public evidence links only; no unsourced claims. |
| 5 | Related nodes | `title` via approved edge schema | Approved relationship labels and node titles only; edge records must be reviewed first. |

Do not populate case-study sections from `role`, `dates`, `trigger`, `problem`, `user`, `reasoning`, `key_decision`, `why`, `links`, or `learned`: these are outside the allowed content-schema fields for slot content. `permissions` remains internal. Diagrams must not contain private information, PHI, or real charts.

## 7. Lens toggle

At launch, the **Engineer** lens is the sole selected view. It presents the same approved node content with restrained emphasis on architecture diagrams and public evidence referenced by `source`; it does not add content from fields outside `content-schema.md`. If no approved source/diagram exists, omit it. The implementation can use static page data and client-side presentation state; no backend is needed.

After launch, the planned PM / Engineer toggle can be added as a second presentation mapping over the same five public fields. Different emphasis or ordering can be applied without changing the content model or page structure. Any future PM/Engineer-specific copy requires an approved schema change first.

## 8. Interaction and responsive rules

- Use semantic headings, ordered lists, buttons, and links; relationship navigation must have a plain-list equivalent.
- Render only `approved: yes` edges. Keep `pending` and `no` edges out of public navigation and visuals.
- Style `led_to` as a solid directional connector; style `concept` as a dashed, non-causal association; style `parallel` as a paired/grouped relationship without a causal arrow. Show the approved edge `label` as relationship metadata. Do not expose `basis` or stable ids as prose.
- Keep a unique primary node listing so each node appears once; link to that same node from multiple approved parent contexts.
- Expand/collapse controls are real buttons with clear labels, `aria-expanded`, and an associated panel. Keep focus on the control after toggle.
- On mobile, cards and branch controls form one column. Expand/collapse targets are at least 44×44 CSS pixels, placed where a thumb can reach them; validate on a real phone.
- On desktop, do not require hover. All details are reachable by click, tap, and keyboard.
- Keyboard order follows visible reading order. Enter/Space activates controls; Tab/Shift+Tab navigate; Escape may close an expanded panel only if focus behavior remains predictable.
- Focus indicators use a high-contrast outline with offset; never remove outlines without a clear replacement.
- Honor `prefers-reduced-motion`; default to no animated tree movement and use instant state changes for reduced motion.
- Plain-list fallback presents every node exactly once with title, summary, status, result, and source; approved relationship links may refer to that same node from multiple contexts. It must work if enhanced interactions fail.
- Meet keyboard-only navigation and Lighthouse 90+ per category as project constraints. Validate one-thumb expand/collapse on a real phone.

## 9. Visual tokens

Values adapt the attached guide's warm palette, flat surfaces, and spacing. Contrast ratios are approximate WCAG relative-luminance calculations and should be checked in implementation.

| Token | Proposed value | Use / rationale |
|---|---|---|
| Background | `#F9F6F2` Raw Silk | Warm off-white canvas from the guide. |
| Surface | `#EEE5D9` Sand Plaster | Quiet card and metadata surface. |
| Text | `#0E0E0E` Charcoal Ink | Primary text; contrast on background approximately **18.3:1**. |
| Accent | `#892500` Rust Hearth | Sparse active state, link, or section rule; contrast on background approximately **8.7:1**. |
| Muted text | `#5C5149` (proposed) | Secondary metadata; contrast on background approximately **7.0:1**. Guide Stone `#868686` is about **3.6:1**, too low for normal-size text. |
| Border | `#8A8178` (proposed) | Thin dividers; approximately **3.7:1** against background. |
| Body font | Raleway 400, 16px / 1.7; system sans fallback | Guide-inspired readable body. |
| Heading font | Poppins 600–700 | Per the user's decision and attached style guide; display style, with responsive sizing and tracking. |
| Type scale | 12px label; 14px metadata; 16px body; 20px card title; 32px section; 62px desktop display / 36px mobile display | Adapts the guide's 62px display scale for smaller screens. Avoid extreme tracking where it harms headline wrapping. |
| Spacing | 4, 8, 12, 16, 24, 32, 48, 72, 112px | Compact base scale; 16–24px inside cards, 72–112px between major sections. |
| Shape / elevation | 0px card radius; 1px border; no shadow | Flat editorial treatment from guide. |
| Content width | 1120px max; 24px desktop and 16px mobile gutters | Readable line lengths; one-column cards. |

Text contrast pairings: Charcoal Ink on Raw Silk ≈18.3:1; Rust Hearth on Raw Silk ≈8.7:1; Muted `#5C5149` on Raw Silk ≈7.0:1. Sand Plaster with Charcoal Ink is approximately 15.7:1. Avoid low-contrast Stone for small text.

## 10. Copy structure table

Node content slots are limited to fields in `content-schema.md`. `permissions` is included to document its hidden treatment; it never appears publicly. The required homepage headline is a page-level exception from `positioning.md`. Static interface control labels are not node-content slots. No personal facts or copy are invented.

| Slot | Purpose | Source field | Who writes it | Max length | Status |
|---|---|---|---|---:|---|
| Homepage headline | State launch positioning | `positioning.md` headline, verbatim | Chat structures | 48 chars | approved |
| Node title | Identify project/role | `title` | Me | 60 chars | TODO |
| Node summary | Concise node description | `one_line` | Chat structures from user-supplied facts | 160 chars | TODO |
| Status label | Indicate project status | `status` | Chat structures | 20 chars | TODO |
| Result value | Show numeric result or pending | `result` | Me | 32 chars | TODO |
| Result evidence | Trace every number | `source` | Me | 120 chars | TODO |
| Case-study title | Identify case study | `title` | Me | 60 chars | TODO |
| Case-study summary | Orient case-study reader | `one_line` | Chat structures from user-supplied facts | 160 chars | TODO |
| Case-study status | Set project status | `status` | Chat structures | 20 chars | TODO |
| Case-study result | Show result honestly | `result` | Me | 32 chars | TODO |
| Case-study source link/label | Provide evidence | `source` | Me | 120 chars | TODO |
| Permission state | Publication gate only | `permissions` | Me | Internal only; not rendered | TODO |

No trigger, reasoning, lessons, dates, role, or other non-schema fields are public content slots in this brief. Approved edge `label` may appear only as relationship metadata under the separate edge schema; `basis` is internal.

## 11. Questions for me

1. Task 3 outline groupings and containment decisions are recorded in `task3-review.md`; approved edge records and exact endpoints were checked against the Task 3 records. Use outline structure for containment, which the current edge kinds cannot encode.

**Task 4 approval checklist — complete:** The headline, newest-first Canopy order, Poppins heading style, editorial stack, and Task 3 outline groupings are approved. TARS has one primary listing in the collapsed TARS sequence branch; the collapsed HPC Student Assistant group links to that entry. The header, headline, and Canopy start visible; older branches and the MISSA trunk start collapsed. The ending thesis wording is explicitly deferred as `TODO`. Task 3 edge approvals and endpoints were checked. Keep node slot content limited to `title`, `one_line`, `status`, `result`, and `source`; `permissions` remains a private publication gate.
