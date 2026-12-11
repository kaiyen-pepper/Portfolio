# Redwood portfolio design brief

## 1. Design authority and current direction

The owner-supplied **Redwood Portfolio Prototype.html** is the exact layout and behavior reference. The owner directed that it takes precedence over conflicting presentation details in earlier planning documents. The Figma/dev handoff supplies implementation notes; where it differs from the HTML, follow the HTML unless the owner approves a change.

The prototype was supplied outside this repository and is not currently stored here. An implementation task must include access to that owner-supplied file. Do not infer missing layouts, content, or behavior from the prototype's title or from earlier design notes.

The current `main` site is an editorial heading followed by a vertical project and relationship list. This brief describes the approved Redwood redesign. The production site is [https://portfolio-six-red-oynb6822j2.vercel.app/](https://portfolio-six-red-oynb6822j2.vercel.app/); `main` is the deployment branch.

## 2. Design principles

1. **Evidence leads.** Every project claim is traceable to the current approved content and its source. Unknowns remain unresolved until the owner supplies them.
2. **Follow the prototype.** Use its tree, cards, nav, Work view, interactions, colors, typography, and responsive treatment as the visual and behavioral reference.
3. **Keep content factual.** Do not turn fixture content or placeholder strings into production copy.
4. **Keep existing project information reachable.** Tree art and connectors supplement semantic project content; all approved projects remain available in the Work view.
5. **Make interaction accessible.** Support keyboard and pointer operation, visible focus, readable status text, and reduced motion.
6. **Preserve publication safeguards.** Internal permissions stay internal. Only approved relationships and public evidence links render.

## 3. Home screen

### Navigation

- Sticky nav with wordmark, Tree and Work tabs, and a Hire Me action.
- Active view uses the rust bottom rule shown in the prototype.
- The mobile layout keeps all navigation items visible, following the prototype.

### Hero

- Centered name and headline, followed by LinkedIn, university badge, Hire Me, and Copy email controls.
- Show the three-item project-age legend beneath the profile controls.
- The prototype's profile strings and URLs are examples, not owner facts. The owner must supply the name, role/headline values, university, LinkedIn URL, and contact email before those values appear in production.
- Do not add unsupplied claims or use prototype example values.

## 4. Tree and Work layouts

### Tree view, desktop

- Use the prototype's 1280px maximum tree area, centered 140px trunk column, and flexible left/right card areas.
- Arrange cards in canopy, middle, and trunk levels. Preserve the prototype's 150px row gap, 16px within-cell gap, and 130px outer-card offset.
- Draw canopy, limbs, trunk, bark, and roots behind the cards. The trunk begins at the canopy center and must not show above the canopy.
- Place newest work above older work only when the ordering is supported by owner-approved dates.

### Tree view, mobile

- Center the trunk behind one card column, with cards no wider than 300px and 80px between cards.
- Order cards newest to oldest only where verified chronology supports it.
- Use bottom-center connector anchors and preserve the prototype's root/canopy placement.

### Work view

- Use the same project cards in a flat responsive grid, without tree art, connectors, or scroll scaling.
- Keep cards full size. Preserve all current approved project content.

### Reference breakpoint detail

The supplied prototype has two nearby responsive thresholds: its CSS switches card/nav presentation at `max-width: 720px`, while its illustration geometry uses the mobile mode below 740px. Preserve these prototype behaviors as written; do not silently unify the thresholds during implementation.

## 5. Node card and content mapping

The prototype card shows a field badge, title, description, status, results, link, and media area. Its detail dialog shows title, description, media, date, status, results, link, field, and branch path.

Map only to owner-approved current data:

| Prototype display | Current source or rule |
| --- | --- |
| Title | `title` |
| Description | `one_line` |
| Status | Current status value, rendered as readable text |
| Results | `result`; preserve `pending` when that is the current value |
| Evidence/link | Public links and source from the approved node record |
| Field badge / branch path | Requires owner-approved field and parent placement data |
| Date / tier | Requires an owner-approved date source; derive tier only from approved dates and the specified age thresholds |
| Media | Use an approved project asset when available; otherwise use the prototype's neutral visual placeholder without implying project content |
| Side | Requires owner-approved desktop placement data |

Do not invent missing fields or assign projects to branches from their title, ID, or an unrelated relationship. Do not add placeholder nodes to production to fill the prototype's eight-card fixture layout. The reviewed `main` dataset has five public nodes; its current approved edge data does not define a complete tree.

Status remains visible as text and is never conveyed by color alone. Keep source evidence for numeric claims. Do not expose permission state, edge basis, private links, or private material.

## 6. Tree illustration and connectors

- Use one inline SVG with separate canopy, limbs, trunk, bark, roots, and connector layers, matching the supplied prototype.
- Draw a 5px rust stub from each card toward the trunk. Draw parent links only when the corresponding relationship is approved and the owner has approved its tree placement.
- Use the prototype's trunk-side bottom-corner anchors on desktop and bottom-center anchors on mobile. Measure untransformed layout positions so connectors stay attached while cards scale.
- When a card is selected, highlight its approved branch path with the prototype's brighter, thicker stroke and dim unrelated cards/connectors to the prototype levels.
- Draw connector paths once as they enter view. Under reduced motion, show them fully drawn without animation.
- Mark decorative tree art and connectors `aria-hidden="true"`; badges, status text, project content, and Work view provide accessible information.

The prototype's illustrative links do not authorize new factual relationships. Render only approved content relationships.

## 7. Selection, dialog, and motion

- Cards are keyboard-operable buttons and expose their expanded state.
- Selecting a card opens the prototype detail dialog and highlights only its approved branch path.
- Close the dialog with Escape, the Close button, or backdrop click. Return focus to the card that opened it.
- On desktop and mobile Tree views, scale, fade, and rotate cards according to their distance from the viewport center, using the prototype's formula and trunk-side transform origin.
- Do not scale cards in Work view. Disable scroll scaling and connector draw-on under `prefers-reduced-motion`.
- Animate only `transform` and `opacity`.

The current site also has case-study routes. Keep those routes unless a separately approved task changes their role; the dialog does not itself authorize their removal.

## 8. Visual tokens and type

Define tokens once in the Tailwind theme or theme CSS, and use tokens in components.

| Token | Value | Use |
| --- | --- | --- |
| bg | `#F9F6F2` | Page background |
| ink | `#0E0E0E` | Primary text and primary button |
| sand | `#EEE5D9` | Badge and surface |
| rust | `#892500` | Wordmark, active state, connectors |
| stone | `#868686` | Borders only; never small text |
| tier-canopy / tier-mid / tier-trunk | `#1A2A14` / `#2F4A1E` / `#7A2E22` | Card fills |
| on-tier / on-tier-muted | `#FFFFFF` / `#E8E2D0` | Text on tier cards |
| tree-trunk | `#9A4A2B` | Trunk, limbs, roots |
| tree-leaf | `#4F7A2E` / `#6B9440` / `#3E6425` | Canopy foliage |
| focus | `#0B5CAD` | Visible keyboard focus |

- Use Poppins 500/600/700 for display and titles and Raleway 400/600/700 for body and UI, loaded with `next/font`.
- Use zero radius, no shadows, a light-only theme, and an 8px spacing base.
- Use a 3px visible focus ring. Do not use Stone for text.

## 9. Content and claim rules

- Use current approved records in `content/nodes.json`; never alter their factual values as part of layout work.
- Render only public content fields and only approved relationships. Keep each project listed once in the primary project content; relationship links refer back to that listing.
- Do not claim Medi-Scribe or the Adaptive Calendar Scheduler is deployed. Use “HIPAA-conscious” for Medi-Scribe, not HIPAA-compliant. Scheduler evaluation results remain pending. Do not invent customer, adoption, or performance claims.
- The headline and profile details must use supplied, approved values. The prototype's `First Last`, `[Role]`, `[X]`, `[Y]`, `[University name]`, placeholder LinkedIn URL, and `hello@example.com` are not production content.
- The project-specific placements in earlier drafts (including Canopy membership and HPC/TARS/MISSA groupings) must not be applied to the current node set without owner confirmation. Preserve evidence/claim restrictions that remain applicable.

## 10. Open inputs

Before implementing project placement or profile content, obtain owner-approved values for:

1. Name, role/headline fields, university, LinkedIn URL, and contact email.
2. Each current node's field/branch, date or tier source, parent relationship, and desktop side.
3. Any project media or project link that is not already present as an approved public link.

Do not replace these open inputs with prototype fixtures or inferred facts. Track implementation sequence and acceptance criteria in `project-plan.md` and technical constraints in `build.md`.
