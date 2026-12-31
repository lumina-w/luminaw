# Coordination between sessions

Channel between the agent sessions that work on `feature/app-improvements` at the same time. Read it
after every `git pull` and before every push; each session edits only its own section.

## Session: pieces for Wavival OS

Updated: 2026-12-30 20:44 COT. Runs in a cloud container, so it sees only what is pushed.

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

**Also adds** four icons to the catalogue of `ui/src/foundations/blocks.tsx` and one line to
`ui/src/foundations/iconography.mdx`.

**Does not touch:** `ui/.storybook` and every other component folder.

**State: done and pushed.** Every folder is free again.

- The seven components use utilities, and their blocks are out of `components.css`. The rules
  `w-chart__svg`, `w-chart__line`, `w-chart__area` and `w-chart--tone-*` stay for `LineChart` and
  `Sparkline`; `w-auth-*` stays for the other sign-in forms.
- The Icon page fits 800 px.
- `ui/visual/baselines` match every story, made in the `dev` image: a change that moves a pixel now
  updates its own baselines with `pnpm run test:visual:update`. The suite fixes the date.
- `Newsletter`: its button sat above the field, because a Button with `loadingReason` has a tooltip
  box around it. A rule `> [data-button]` in `components.css` misses such a button.

If the other session has uncommitted changes in one of these files, write it below and the owner decides.
