# Portfolio build specification

## Task status

- **Task 3 — Outline and relationship review:** Complete and reviewed. Decisions and review notes are recorded in `task3-review.md` and the Task 4 approval checklist below.
- **Task 4 — Design decisions:** Complete and reviewed. The approved design decisions and remaining deferred thesis wording are recorded in the Task 4 approval checklist below.
- **Task 6 — GitHub workflow:** Complete and reviewed. The owner confirmed that the required CI checks, secret scanning availability/status, and no-push workflow are in place. Required CI checks are confirmed for the protected `main` branch.

## Fixed stack and boundaries

- Static Next.js output, TypeScript, Tailwind CSS, deployed on Vercel.
- No graph library and no backend. Build-time validation is part of the static build.
- Public content lives in a typed data file, with exactly one MDX case study per node. Private drafts, raw answers, and permission notes stay outside this repository.
- `SITE_URL` is the one site URL config value. It may be the documented placeholder for local/preview work; production builds must reject it.
- This document specifies the build only. It does not authorize copying the private Task 2/3 records into the public repository.

## Proposed repository structure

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
│   └── RelationshipList.tsx       # accessible relationship presentation
├── content/
│   ├── nodes.ts                   # typed node records, including internal permissions
│   ├── edges.ts                   # typed relationship records from edge-schema.md
│   └── case-studies/
│       ├── <node-id-1>.mdx
│       └── <node-id-2>.mdx        # exactly one file per node; TODO ids until finalized
├── lib/
│   ├── schema.ts                  # types and enums
│   ├── validate-content.ts        # build-time validator
│   └── site-config.ts             # SITE_URL
├── public/
│   └── ...                        # approved public assets only
├── scripts/
│   └── validate-content.ts        # command entry point for validator
├── .github/workflows/             # CI: validator and static build
├── next.config.ts
├── package.json
├── postcss.config.mjs
├── tailwind.config.ts
└── tsconfig.json
```

Use stable node IDs for MDX filenames and routes. The `<node-id-…>` entries above are structural examples, not actual content. Do not create placeholder case studies that imply the node inventory is ready. Every public node must have one corresponding MDX file, and every case study must correspond to exactly one node.

## Data and rendering

- Store nodes and edges in the two data files. The node record follows `content-schema.md` plus the broader field list in `project-plan.md`; the edge record follows `edge-schema.md`.
- The approved design allows public node copy only from `title`, `one_line`, `status`, `result`, and `source`. `permissions` is a private gate and must not be passed into rendered page props or output HTML. The other model fields are available for the case-study record but are not automatically homepage copy.
- Render only edges whose `approved` value is `yes`. Never use `basis` as public copy. Give every node one primary listing; relationship contexts link to that listing rather than duplicating it.
- Provide a plain-list representation as the baseline navigation. Relationship styling may enhance it, but all nodes and approved relationships remain understandable when enhancement is unavailable.
- Keep site copy factual. Unknown values are `TODO` in working records; production validation rejects any remaining TODO.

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

`edge-schema.md` does not define edge IDs. **Proposed, awaiting owner approval:** `{from}__{kind}__{to}`, with the `led_to` kind written as `led-to` in the ID (for example, `from-id__led-to__to-id`) and `concept` written unchanged. The user named `led-to` and `concept`, while the edge enum also includes `parallel`; do not silently infer whether `parallel` IDs should use `parallel` or whether that kind is excluded. Until approved, the ID convention is unresolved and no data should be treated as conforming to a settled convention.

If approved, validator checks for this convention must:

1. Recompute the expected ID from `from`, `kind`, and `to`, applying the approved kind spelling, and require an exact match.
2. Require the ID to be unique and reject duplicate `(from,to,kind)` edge signatures.
3. Confirm `from` and `to` each refer to exactly one existing node and differ from each other.
4. Reject unknown kinds and, if the final convention does not define `parallel`, flag any `parallel` record for owner resolution instead of guessing its ID format.
5. Continue rejecting cycles in `led_to` relationships; ID format does not change edge semantics.

**Fields only the portfolio owner may write:** `trigger` and `reasoning`, per `project-plan.md`. Chat may structure the owner's answers but must not supply these facts. The owner also controls edge approval and publication permission; those are approval gates, not permission for an assistant to infer the values. All other factual content must still come from supplied files or the owner's answers; unknowns stay `TODO`.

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
| Production URL configured | `SITE_URL` and build mode | Production build has `SITE_URL` missing, blank, or equal to `firstnamelastname.com` / the configured placeholder value | `Production build: SITE_URL still uses the placeholder; configure the production domain.` |

Also enforce the edge-schema structural rules: unique node IDs, distinct endpoints (no self-edge), no duplicate `(from,to,kind)` edges, valid enum values, and no cycles among `led_to` edges. These are not substitutes for the six required rules above. Private links may exist in private source records but must never be rendered or copied into the public output; the public data set should contain only links marked `public`.

## Small PR sequence

Each PR should be independently reviewable, built from approved inputs, and contain no private drafts or permission notes. Do not populate node facts before the corresponding records and permissions are approved for publication.

| PR | One-sentence scope | Files touched | Acceptance check |
|---|---|---|---|
| 1. Static shell | Create the static Next.js, TypeScript, Tailwind, and Vercel-ready project shell with a single placeholder homepage. | `package.json`, `next.config.ts`, `tsconfig.json`, `tailwind.config.ts`, `postcss.config.mjs`, `app/layout.tsx`, `app/page.tsx` | Clean install and static production build succeed; no backend or graph dependency is present. |
| 2. Data schema | Add the node/edge enums, TypeScript types, and public data-file shape without importing private inventory content. | `lib/schema.ts`, `content/nodes.ts`, `content/edges.ts` | TypeScript accepts a minimal schema fixture and rejects invalid enum values; no personal facts are added. |
| 3. Validator | Add build-time validation for the required content, permission, source, edge, and production URL rules. | `lib/validate-content.ts`, `scripts/validate-content.ts`, `package.json`, `.github/workflows/validate.yml` | Validator fixtures cover each specified failure and a clean fixture passes; CI runs validator before build. |
| 4. Accessible content rendering | Build the editorial page and case-study renderer from approved records, with the list as the primary accessible structure. | `app/page.tsx`, `app/case-studies/[id]/page.tsx`, `components/NodeCard.tsx`, `components/BranchList.tsx`, `components/RelationshipList.tsx`, `content/nodes.ts`, `content/edges.ts` | All published nodes appear once, only approved edges render, and a plain-list path reaches each node. |
| 5. MDX case studies | Add one approved MDX case study and its static route per publishable node. | `content/case-studies/<node-id>.mdx` (one file per node), `app/case-studies/[id]/page.tsx` | Every published node has exactly one generated case-study route and no orphan MDX files. |
| 6. Visual and responsive pass | Apply the approved editorial styling and interaction behavior across desktop and mobile. | `app/globals.css`, `tailwind.config.ts`, `components/*` | Keyboard-only navigation works, focus is visible, controls meet 44×44 CSS px, and contrast uses approved readable pairings. |
| 7. Deployment configuration | Add preview/production Vercel configuration and production metadata using the real `SITE_URL` only after it is known. | `lib/site-config.ts`, `app/layout.tsx`, `.github/workflows/*`, `vercel.json` (if required) | Preview deploy works; production build fails on placeholder URL and passes once the configured real URL is supplied. |

## Accessibility requirements from the launch gate

- **Keyboard-only:** all content and controls are operable by keyboard; reading and tab order follows the visible order; Enter/Space activate controls; focus remains predictable after expand/collapse; visible high-contrast focus outlines are retained. Desktop behavior must not depend on hover.
- **Plain-list fallback:** every node is reachable in a semantic list exactly once, with title, summary, status, result, and source. Relationships refer back to those same entries. This fallback remains usable if enhanced tree/relationship interactions fail.
- **Contrast:** use text and accent colors with sufficient contrast on their backgrounds. `design.md` lists Charcoal Ink `#0E0E0E` on Raw Silk `#F9F6F2` at about 18.3:1, Rust Hearth `#892500` at about 8.7:1, and Muted `#5C5149` at about 7.0:1; avoid Guide Stone `#868686` for normal text (about 3.6:1). Status must be text, not color alone.

## Final Task 5 content approval

**Approved by the portfolio owner on 2026-12-08 for Task 5 implementation:** use the following six Task 3 node records as the case-study content set for now:

- `adaptive-calendar-scheduler` — Adaptive Calendar Scheduler
- `missa-events-director` — MISSA Events Director
- `missa-website-redesign-and-development` — MISSA website redesign and development
- `missa-cybersecurity-awareness-fair-csaf` — MISSA Cybersecurity & Awareness Fair (CSAF)
- `meal-prep` — Meal Prep
- `claude-101-and-ai-fluency-certifications` — Claude 101 and AI Fluency certifications

This approval settles the Task 5 case-study selection. Implement one MDX case study and static route for each listed node. Use the approved Task 3 node and edge records as the source inputs; keep node copy within the approved `title`, `one_line`, `status`, `result`, and `source` fields, and render only approved edges. Do not add facts or copy from fields outside the approved design slots. This approval is for Task 5 implementation and does not change any source data or permission values in the Task 3 records.

## Remaining decisions outside Task 5 approval

1. Approve or revise the proposed edge ID convention `{from}__{kind}__{to}`, including whether `parallel` uses the same convention and how the `led_to` enum spelling maps to `led-to`.
2. The production `SITE_URL` remains the documented `firstnamelastname.com` placeholder until domain purchase; what exact production URL should replace it after purchase?
3. The closing thesis remains deferred as `TODO` until you provide approved wording.
4. For records not listed in the final Task 5 approval above, resolve any numeric or factual claims that lack evidence because of privacy, clearance, or unavailable data before considering them for publication.

Writing about a record is distinct from having evidence for every claim or third-party publication clearance. Do not convert the user's broad permission to discuss records into invented evidence, a cleared permission state, or permission to expose restricted artifacts. Keep unsupported details out of public copy, retain source and permission gates, and state only claims supported by available sources.
