# Portfolio build specification

## Task status

- **Existing foundation:** The static Next.js site, public content model, validator, case-study routes, approved relationship list, and GitHub validation/build workflow are present on `main`.
- **Redwood redesign:** Planned. `project-plan.md` tracks the owner inputs and the small implementation tasks. This build spec preserves the existing content and delivery safeguards while replacing the homepage presentation direction.

## Fixed stack and boundaries

- Static Next.js output, TypeScript, Tailwind CSS, deployed on Vercel.
- No graph library and no backend. Build-time validation is part of the static build.
- Public content lives in a typed data file, with exactly one MDX case study per node. Private drafts, raw answers, and permission notes stay outside this repository.
- `SITE_URL` is the one site URL config value. Production builds must use `https://portfolio-six-red-oynb6822j2.vercel.app/`; preview builds may use preview configuration.
- This document specifies the build only. It does not authorize copying the private Task 2/3 records into the public repository.

## Current repository structure and planned additions

```text
portfolio/
├── app/
│   ├── layout.tsx                 # shared document shell and metadata
│   ├── page.tsx                   # static portfolio page
│   └── case-studies/
│       └── [id]/page.tsx          # static MDX route per node
├── components/
│   ├── NodeCard.tsx
│   ├── BranchList.tsx
│   ├── RelationshipList.tsx       # approved relationship presentation
│   ├── Tree.tsx                   # planned responsive tree composition
│   ├── TreeArt.tsx                # planned inline SVG illustration
│   ├── Connectors.tsx             # planned approved relationship paths
│   ├── DetailDialog.tsx           # planned selected-node dialog
│   └── WorkView.tsx               # planned flat Work view
├── content/
│   ├── nodes.json                 # existing public project records
│   ├── edges.json                 # existing approved relationship records
│   └── case-studies/              # existing case-study content
├── lib/
│   ├── schema.ts                  # types and enums
│   ├── public-content.ts          # public content projection
│   └── site-config.ts             # SITE_URL
├── scripts/
│   ├── validate.mjs               # build-time validator
│   └── validate-fixtures.mjs      # validator fixture checks
├── .github/workflows/             # CI: validator and static build
├── next.config.ts
├── package.json
├── postcss.config.mjs
├── tailwind.config.ts
└── tsconfig.json
```

Use stable node IDs for case-study routes. Do not create placeholder case studies that imply the node inventory is ready. Keep case-study content aligned with existing public nodes.

## Data and rendering

- Store public nodes and edges in the existing JSON data files. Their types and public projection are defined in `lib/schema.ts` and `lib/public-content.ts`.
- The approved design allows public node copy only from `title`, `one_line`, `status`, `result`, and `source`. `permissions` is a private gate and must not be passed into rendered page props or output HTML. The other model fields are available for the case-study record but are not automatically homepage copy.
- Render only edges whose `approved` value is `yes`. Never use `basis` as public copy. Give every node one primary listing; relationship contexts link to that listing rather than duplicating it.
- Render the Tree and Work views from the existing public node model. Keep all facts and approved relationships understandable through semantic HTML and the Work view; tree illustration and connectors are decorative enhancements.
- Keep site copy factual. Unknown values are `TODO` in working records; production validation rejects any remaining TODO.

## Redwood layout and behavior

The owner-supplied **Redwood Portfolio Prototype.html** is the exact visual and behavioral reference. The owner has directed that the prototype takes precedence over conflicting layout details in prior planning docs. The prototype is an external task input and is not currently stored in this repository; do not guess at details that cannot be checked against the supplied file.

- Preserve the existing Next.js static build, public content model, validator, case-study routes, and approved-edge gate. Adapt the presentation around them; do not replace the factual dataset with prototype fixture records.
- Match the prototype's sticky nav, centered hero and legend, redwood illustration, tier-colored cards, desktop three-column tree, single-column mobile tree, flat Work view, card selection, scroll scaling, branch connectors, and detail dialog.
- Use the Redwood token values from `AGENTS.md`. Keep the stone token for borders only, use the focus token for visible keyboard focus, use square corners, and use no shadows.
- Do not ship prototype examples (`First Last`, `[Role]`, `[X]`, `[Y]`, `[University name]`, `hello@example.com`, placeholder LinkedIn URL, or fixture cards). Required owner profile values must be supplied before they are displayed.
- Current public records do not define the prototype's field/branch, parent, age tier, or desktop side assignments. Do not infer those assignments from project titles, node IDs, or unrelated relationship edges. The owner must approve the placement inputs before tree positions are implemented. Keep existing content facts unchanged.
- Only approved relationships may be drawn as project-to-project links. The current approved edge set does not define a complete tree; do not create extra links to make the illustration look connected.
- Desktop tree geometry, mobile ordering, connector anchors, card scaling, dialog behavior, and reduced-motion behavior must match the supplied prototype. Keep the Work view full-size and free of tree scaling and connectors.
- Keep the existing case-study routes unless a later approved task explicitly changes their purpose. The prototype dialog is an additional interaction requirement, not authorization to delete existing routes.

## TypeScript schema

Implement `lib/schema.ts` with the following schema (the `satisfies` pattern may be used for authored records):

```ts
export const NODE_TYPES = ["curiosity", "project", "role", "lesson", "credential"] as const;
export type NodeType = (typeof NODE_TYPES)[number];

export const NODE_STATUSES = ["shipped", "in-development", "planned"] as const;
export type NodeStatus = (typeof NODE_STATUSES)[number];

export const PERMISSION_STATES = ["cleared", "uncleared", "not needed"] as const;
export type PermissionState = (typeof PERMISSION_STATES)[number];

export const EDGE_KINDS = ["led_to", "concept", "parallel"] as const;
export type EdgeKind = (typeof EDGE_KINDS)[number];

export const EDGE_APPROVALS = ["yes", "no", "pending"] as const;
export type EdgeApproval = (typeof EDGE_APPROVALS)[number];

export type PortfolioLink = {
  url: string;
  label: string;
  visibility: "public" | "private";
};

export type NodeResult = number | "pending" | "TODO";
export type TodoString = string | "TODO";

export interface PortfolioNode {
  id: TodoString;
  title: TodoString;
  one_line: TodoString;
  type: NodeType | "TODO";
  status: NodeStatus | "TODO";
  role: TodoString;
  dates: TodoString;
  trigger: TodoString;
  problem: TodoString;
  user: TodoString;
  reasoning: TodoString;
  key_decision: TodoString;
  why: TodoString;
  result: NodeResult;
  learned: TodoString;
  source: TodoString;
  links: PortfolioLink[];
  permissions: PermissionState | "TODO";
  led_to: string[]; // edge IDs use a proposed convention pending owner approval
}

export interface PortfolioEdge {
  id: TodoString;
  from: string;
  to: string;
  kind: EdgeKind | "TODO";
  label: TodoString;
  approved: EdgeApproval;
  basis: TodoString;
}
```

`lib/schema.ts` defines the edge kinds but does not settle edge IDs. **Proposed, awaiting owner approval:** `{from}__{kind}__{to}`, with the `led_to` kind written as `led-to` in the ID (for example, `from-id__led-to__to-id`) and `concept` written unchanged. Do not silently infer whether `parallel` uses the same convention or is excluded. Until approved, the ID convention is unresolved and no data should be treated as conforming to a settled convention.

If approved, validator checks for this convention must:

1. Recompute the expected ID from `from`, `kind`, and `to`, applying the approved kind spelling, and require an exact match.
2. Require the ID to be unique and reject duplicate `(from,to,kind)` edge signatures.
3. Confirm `from` and `to` each refer to exactly one existing node and differ from each other.
4. Reject unknown kinds and, if the final convention does not define `parallel`, flag any `parallel` record for owner resolution instead of guessing its ID format.
5. Continue rejecting cycles in `led_to` relationships; ID format does not change edge semantics.

The portfolio owner supplies all factual values, including `trigger` and `reasoning`, and controls edge approval and publication permission. These are approval gates, not permission for an assistant to infer values. All factual content must come from supplied files or the owner's answers; unknowns stay `TODO`.

## Build-time validator contract

Run the validator before `next build`, and run it in CI as a required check. Each validation error should identify the node ID or edge, field/path, and the exact rule message below. Production mode is determined by the build environment and must be passed explicitly into the validator.

| Rule | Input | Failure condition | Error message |
|---|---|---|---|
| Result is present | Every node's `result` | Empty/whitespace string, missing/undefined/null result, or a value containing `[X]` (case-insensitive) | `Node "{id}": result is blank or contains the [X] placeholder.` |
| No TODO text | Every string field in node and edge data, including links and MDX body/frontmatter; ignore non-string values | Any string contains `TODO` (case-insensitive), including a value equal to `TODO` | `Content "{path}": TODO text is not allowed in a build.` |
| Published permissions cleared | Node records selected for publication | A published node has `permissions: "uncleared"` (and reject `TODO` via the TODO rule) | `Node "{id}": cannot publish while permissions are uncleared.` |
| Number has a source | Node factual content (`title`, `one_line`, `role`, `dates`, `trigger`, `problem`, `user`, `reasoning`, `key_decision`, `why`, `result`, `learned`, and MDX prose) plus `source` | A numeric claim appears and `source` is blank or TODO; the result itself may be `pending`. Apply to number tokens, not digits inside URLs/IDs or date syntax. | `Node "{id}": numeric claim "{claim}" has no source.` |
| Edge endpoints exist | Node IDs and every edge's `from` and `to` | Either endpoint does not match exactly one node ID | `Edge "{edgeId}": {endpoint} node "{nodeId}" does not exist.` |
| Proposed edge ID format (pending approval) | Edge `id`, `from`, `kind`, and `to` | After owner approval of the convention, `id` is not the exact derived value; it is duplicated; or `kind` has no approved spelling (currently unresolved for `parallel`) | `Edge "{edgeId}": id must match "{from}__{kindToken}__{to}" under the owner-approved edge ID convention.` |
| Production URL configured | `SITE_URL` and build mode | Production build has `SITE_URL` missing, blank, equal to the old placeholder, or different from the owner-approved production URL | `Production build: SITE_URL must match the owner-approved production domain.` |

Also enforce the edge-schema structural rules: unique node IDs, distinct endpoints (no self-edge), no duplicate `(from,to,kind)` edges, valid enum values, and no cycles among `led_to` edges. These are not substitutes for the six required rules above. Private links may exist in private source records but must never be rendered or copied into the public output; the public data set should contain only links marked `public`.

## Small PR sequence

Each PR should be independently reviewable, built from approved inputs, and contain no private drafts or permission notes. Do not populate node facts before the corresponding records and permissions are approved for publication.

| Task | One-sentence scope | Files touched | Acceptance check |
|---|---|---|---|
| 1. Owner inputs | Record the owner's approved profile values and per-node tree placements needed by the prototype; do not infer missing facts or positions. | No code files until inputs are supplied; then only the approved config/data structure. | Every visible profile value and every tree placement has an owner-provided source; no sample placeholder is used in production. |
| 2. Redwood tokens and shell | Add the reference tokens and fonts and adapt the existing home shell to the prototype's nav, hero, and legend. | `app/layout.tsx`, `app/page.tsx`, `app/globals.css`, `tailwind.config.ts`, and approved profile config if needed. | Layout matches the supplied prototype at desktop and mobile widths; fonts use `next/font`; no hard-coded component colors. |
| 3. Cards and tree layout | Restyle existing nodes as prototype cards and place them in the responsive three-column/mobile tree using only approved placement data. | `components/NodeCard.tsx`, new tree/layout components and helpers, approved presentation data only. | Existing factual content remains unchanged; desktop and mobile layouts match the prototype; cards remain keyboard accessible. |
| 4. Tree illustration and connectors | Add the layered inline SVG and draw stubs/approved relationship links from layout positions. | New `components/TreeArt.tsx` and connector component/helper. | Art stays behind the canopy/trunk as in the prototype; connectors remain attached across resize and scaling; unapproved links do not render. |
| 5. Selection and detail dialog | Add prototype card selection, branch highlighting, scroll scaling, and modal behavior with reduced-motion support. | New interaction hook and dialog component; card/tree/connector integration. | Keyboard, Escape, Close, backdrop, and focus return work; only transform/opacity animate; Work view has no scaling. |
| 6. Work view and responsive finish | Add the full-size flat Work view and complete nav switching and mobile behavior. | `app/page.tsx`, Work/tree view components, relevant styles. | Tree/Work switching and 1440, 900, 390, and 360 widths match the supplied reference; all existing nodes remain reachable. |
| 7. Quality and deployment follow-up | Add missing lint/typecheck scripts and any approved accessibility/link checks; use the known production URL. | `package.json`, CI and metadata files only as scoped. | Validator, lint, typecheck, and build pass; preview stays non-indexable; production metadata uses `https://portfolio-six-red-oynb6822j2.vercel.app/`. |

## Accessibility requirements from the launch gate

- **Keyboard-only:** all content and controls are operable by keyboard; reading and tab order follows the visible order; Enter/Space activate controls; focus remains predictable after expand/collapse; visible high-contrast focus outlines are retained. Desktop behavior must not depend on hover.
- **Plain-list fallback:** every node is reachable in a semantic list exactly once, with title, summary, status, result, and source. Relationships refer back to those same entries. This fallback remains usable if enhanced tree/relationship interactions fail.
- **Contrast:** use text and accent colors with sufficient contrast on their backgrounds. `design.md` lists Charcoal Ink `#0E0E0E` on Raw Silk `#F9F6F2` at about 18.3:1, Rust Hearth `#892500` at about 8.7:1, and Muted `#5C5149` at about 7.0:1; avoid Guide Stone `#868686` for normal text (about 3.6:1). Status must be text, not color alone.

## Inputs pending before implementation

1. Approve or revise the proposed edge ID convention `{from}__{kind}__{to}`, including whether `parallel` uses the same convention and how the `led_to` enum spelling maps to `led-to`.
2. Supply or approve the profile values needed by the prototype hero, including name, role headline fields, university, LinkedIn URL, and contact email. Until then, omit those values rather than shipping prototype examples.
3. Supply or approve the tree placement for each existing public node (field/branch, tier or date source, parent relationship, and desktop side). The current approved edges do not define all of these values.
4. The closing thesis remains deferred as `TODO` until you provide approved wording.
5. Which numeric or other factual claims lack evidence because of privacy, clearance, or unavailable data, so they can be omitted or marked `TODO` rather than presented as verified?

Writing about a record is distinct from having evidence for every claim or third-party publication clearance. Do not convert the user's broad permission to discuss records into invented evidence, a cleared permission state, or permission to expose restricted artifacts. Keep unsupported details out of public copy, retain source and permission gates, and state only claims supported by available sources.
