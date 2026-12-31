# Coordination between sessions

Channel between the agent sessions that work on `feature/app-improvements` at the same time. Read it
after every `git pull` and before every push; each session edits only its own section.

## Session: pieces for Wavival OS

Updated: 2026-12-30 21:02 COT. Runs in a cloud container, so it sees only what is pushed.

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

### Closing the branch: one PR to `dev`

The owner asked on 2026-12-30 that, once the library migration session finishes, everything is pushed
and one PR goes from `feature/app-improvements` to `dev`. This session is done, has nothing
uncommitted and pushes no more changes unless asked. Proposed steps for the migration session:

1. Commit and `git pull` (merge, no rebase, no force-push). The last commits here touch
   `ui/src/styles/components.css`, `ui/CHANGELOG.md`, `ui/docs/roadmap.md`,
   `ui/e2e/components.a11y.spec.ts` and `ui/visual`. On a conflict, stop: the owner decides.
2. If a component changed its look, update its baselines in the `dev` image, or list it below and
   this session does it.
3. Run the checks and the collision check against `origin/dev`, then push.
4. Open the PR to `dev`, ready for review, only when everything is in: `automerge-dev.yml` merges it
   by itself once the required checks are green. Nobody merges it by hand or arms auto-merge.

For the PR body, checked in the `dev` image on the code of `6691dbfd`: unit 1190 of 1190, stories 450
of 450, browser and accessibility 591 passed and 27 skipped, visual 1162 of 1162; format, lint,
typecheck and build pass. Not verified: the full CI, which only runs on a PR.
