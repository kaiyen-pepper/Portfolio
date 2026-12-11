# Redwood portfolio adaptation plan

## Goal and boundaries

Adapt the existing portfolio on `main` to the owner-approved Redwood Portfolio prototype. Follow the prototype's layout and behavior exactly; use supporting build notes only where they do not conflict with the prototype or the owner's later decisions.

Production URL: [https://portfolio-six-red-oynb6822j2.vercel.app/](https://portfolio-six-red-oynb6822j2.vercel.app/). `main` is the deployment branch.

The prototype was supplied outside this repository and is not currently checked in. Implementation tasks must have access to the owner-supplied file; do not invent details from its title or the handoff. The owner may approve a repository-local reference copy in a separate task.

Keep all existing factual content and publication safeguards. Do not import the prototype's sample profile, sample links, or placeholder cards into production. Never change factual values in `content/nodes.json` without the owner's edits.

## Current baseline on `main`

- Static Next.js App Router app, Tailwind, Vercel static output.
- Existing public node model and JSON, approved relationship data, content validator, case-study routes, and CI validation/build workflow.
- Homepage currently presents an editorial heading and a vertical node/relationship list.
- Five public nodes and one approved relationship are present in the reviewed `main` snapshot.
- The project has no Redwood tree layout, tree illustration, tier card styling, branch connectors, scroll scaling, selection state, detail dialog, prototype nav/hero, or Work view.
- Current node records do not define all tree placement inputs: field/branch, tier or age source, parent, and desktop side. Existing approved edges do not supply a complete tree.
- Current public profile details needed for the prototype hero are not present in the project data.

## Owner inputs required before placement and profile content

1. Provide or approve the name, role/headline fields, university, LinkedIn URL, and email the prototype should show. Until supplied, omit those content values; never publish the prototype samples.
2. For each public node, provide or approve field/branch, tier or the date used to derive it, parent relationship, and desktop side. Do not infer these from titles, IDs, or unrelated edges.
3. Confirm the task has access to the owner-supplied HTML prototype. Do not use placeholder fixture nodes as substitutes for real project content.

These are content and presentation inputs, not implementation choices for Codex to guess.

## Small task sequence

Do one task per local branch, commit locally, and do not push. Keep each diff within its listed scope.

| Task | Scope | Likely files | Acceptance |
| --- | --- | --- | --- |
| 1. Owner-approved inputs | Record only the supplied profile and tree-placement inputs in an owner-approved structure. Do not edit factual node copy. | A new presentation config/data file only if approved; `content/nodes.json` stays factually unchanged. | Every displayed profile value and placement traces to owner input; no placeholder or invented assignment is shipped. |
| 2. Redwood tokens and shell | Add missing design tokens and `next/font` fonts; adapt the homepage shell to the prototype's nav, hero, and legend. | `app/layout.tsx`, `app/page.tsx`, `app/globals.css`, `tailwind.config.ts`; profile config only if approved. | Prototype layout is followed at desktop/mobile widths; components use tokens; no sample profile values appear. |
| 3. Node cards and tree layout | Restyle the existing node data as tier cards and build the desktop and mobile tree layout. | `components/NodeCard.tsx`, new tree/layout components, approved placement data. | Existing node facts remain unchanged; DOM and keyboard order follow newest-first order where verified; layout matches the prototype. |
| 4. Tree illustration | Add the layered inline SVG for canopy, limbs, trunk, bark, and roots using the prototype geometry. | New `components/TreeArt.tsx` and its styles/helper. | Trunk begins at canopy center and is not visible above the canopy at widths from 1440 to 360; illustration is `aria-hidden`. |
| 5. Branch connectors | Draw one trunk stub per card and links only for approved parent relationships. | New connector component/helper; tree integration. | Anchors remain attached during resizing and card transforms; unapproved or inferred relationships do not render; reduced motion shows complete paths. |
| 6. Selection, scaling, and detail dialog | Add prototype selection, branch highlighting, scroll scaling, and modal detail behavior. | New interaction hook and dialog component; card/connector integration. | Keyboard and pointer behavior match the prototype; Escape, Close, and backdrop close; focus returns to opener; reduced motion disables animation. |
| 7. Work view and navigation | Add the flat Work view and working Tree/Work navigation without tree scaling or connectors in Work. | `app/page.tsx`, view/navigation components, relevant styles. | Both views show existing approved content; Work cards stay full-size; mobile nav and cards remain usable. |
| 8. Quality and deployment follow-up | Add missing lint/typecheck scripts and any separately approved accessibility/link checks; update production metadata/configuration. | `package.json`, CI/metadata files only as scoped. | Validate, lint, typecheck, and build pass when those scripts are available; production metadata uses the known Vercel URL; preview remains non-indexable. |

## Existing work to preserve

- Keep the static Next.js build and existing validator.
- Keep the current node/edge schema, public content projection, and approved-edge filtering unless a separately approved task changes their structure.
- Keep existing case-study routes. The prototype dialog adds an interaction; it does not by itself authorize deleting routes.
- Preserve the semantic content/relationship access already present. Illustration and connectors supplement the project information.
- Keep current GitHub Actions validation/build workflow. Add missing checks only in the scoped quality task.

## Suggested follow-ups

- Propose aligning `design.md` with the Redwood reference; leave it unchanged until the owner approves that separate adaptation.
- Add the prototype to a repository-local reference location in a separate approved task if it should be available to future Codex tasks without reattaching it.
