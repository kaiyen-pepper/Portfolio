# Codex instructions

## Task boundaries

- Do one scoped task at a time on a new local branch. Commit locally. Never push, open a pull request, or change remotes; the owner reviews and publishes.
- Keep branch names, commit messages, and code comments public-safe. Do not include private details, names of people or clubs, permission notes, or private drafts.
- Never read the private sibling folder. Read outside-repository material only when the owner explicitly supplies it for the current task.
- Keep changes within the task scope. List extra observations as suggested follow-ups; do not implement them.

## Content and privacy

- Never invent project facts, names, dates, metrics, quotes, outcomes, or owner profile details. Unknown content stays `TODO` in planning and development fixtures.
- Never ship placeholders. `TODO`, bracketed examples, and fixture-only content may appear only in `content/fixtures.json` or other explicitly development-only fixtures.
- Never edit factual values in `content/nodes.json`. Change structure or types only when the task explicitly calls for it; the owner supplies and approves facts and publication permissions.
- Do not claim that Medi-Scribe or the Adaptive Calendar Scheduler is deployed; call Medi-Scribe “HIPAA-conscious,” not HIPAA-compliant; do not report pending Scheduler evaluation results; do not add unsourced customer, adoption, or performance claims.
- No secrets, analytics, trackers, or third-party scripts.

## Design authority

- The owner-supplied **Redwood Portfolio Prototype.html** is the exact layout and behavior reference for the redesign. The owner has directed that it takes precedence over conflicting layout details in supporting specs. Do not fill gaps by guessing.
- The prototype is not currently stored in this repository. Use it only when explicitly supplied for the task. A future task may add an approved repository-local reference copy.
- The production site is [https://portfolio-six-red-oynb6822j2.vercel.app/](https://portfolio-six-red-oynb6822j2.vercel.app/). `main` is the deployment branch.

## Stack and design tokens

- Static Next.js App Router, TypeScript, Tailwind CSS, and Vercel. No backend, CMS, graph library, animation library, analytics, or theme toggle.
- Keep public project facts in `content/nodes.json`; approved relationships live in `content/edges.json`.
- Define each color token once in `tailwind.config.ts` or the theme CSS. Components must use tokens rather than hard-coded hex values.

| Token | Value |
| --- | --- |
| bg | `#F9F6F2` |
| ink | `#0E0E0E` |
| sand | `#EEE5D9` |
| rust | `#892500` |
| stone | `#868686` (borders only; never text) |
| tier-canopy / tier-mid / tier-trunk | `#1A2A14` / `#2F4A1E` / `#7A2E22` |
| on-tier / on-tier-muted | `#FFFFFF` / `#E8E2D0` |
| tree-trunk | `#9A4A2B` |
| tree-leaf | `#4F7A2E` / `#6B9440` / `#3E6425` |
| focus | `#0B5CAD` |

- Load Poppins 500/600/700 and Raleway 400/600/700 with `next/font`.
- Use zero radius, no shadows, a light theme, and an 8px spacing base. Match the supplied prototype for layout and behavior.

## Code conventions and accessibility

- TypeScript strict; no `any`. Use server components by default. Use client components only for interaction that needs them.
- Keep one component per file under `components/` and pure helpers under `lib/`.
- Animate only `transform` and `opacity`; honor `prefers-reduced-motion` for every animation.
- Use semantic HTML. Every interactive element must be keyboard reachable with a visible 3px focus ring.
- Keep status visible as text and preserve accessible non-visual access to project and relationship information.

## Checks and completion

- Run `npm run validate`, `npm run lint`, `npm run typecheck`, and `npm run build` before finishing when those scripts are available. If a required script is missing, report that plainly; do not claim it passed.
- Report files changed, commands and results, assumptions, and suggested follow-ups. If a required check fails, fix it within scope or report the failure.
