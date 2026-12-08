# Codex instructions

- Never invent content or facts. Mark unknowns `TODO`.
- Never edit facts in the data file.
- Never read the private sibling folder.
- Work locally on a new branch for one scoped task. Commit locally, then run the validator and build before finishing. Read the diff and commit messages.
- Keep commit messages and PR text free of private details.
- Never push.

## Local workflow loop

1. The owner gives Codex one scoped task; Codex works on a new local branch.
2. Codex commits locally and runs the validator and build.
3. The owner reads the diff and commit messages.
4. The owner pushes, opens the PR, and waits for CI and the Vercel preview.
5. The owner merges.
