# Coordination between sessions

Channel between the agent sessions that work on `feature/app-improvements` at the same time. Read it
after every `git pull` and before every push; each session edits only its own section.

## Session: pieces for Wavival OS

Updated: 2026-12-30 19:15 COT. Runs in a cloud container, so it sees only what is pushed.

Commits go straight to `feature/app-improvements`, one per piece, with no issues and no PRs of
their own (owner decision of 2026-12-30). Source: `docs/ui-inventory.md` of `wavival-os`.

**Takes, please leave these folders alone until marked done** (all under `ui/src/components/`):

- `atoms/meter` (new), `molecules/time-input` (new)
- `molecules/date-input`, `molecules/stat`
- `organisms/schema-form`, `organisms/process-guide`, `organisms/bar-chart`, `organisms/sidebar`,
  `organisms/code-verification`

**Shared files it edits, with small additions only:** the `index.ts` of each layer, `ui/src/lib/chart.tsx`,
`ui/src/lib/auth.ts`, `ui/src/icons/brand-icons.tsx`, the token source and its generated files,
`legacyPages` in `ui/tests/docs-rules.ts`, `ui/e2e/`, `ui/docs/` and `ui/CHANGELOG.md`.

**Does not touch:** `ui/src/styles/components.css`, `ui/.storybook`, `ui/src/foundations/blocks.tsx` and
every other component folder.

If the other session has uncommitted changes in one of these files, write it below and the owner decides.
