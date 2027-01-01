# Checkpoint

## Current state
- Branch `feature/app-improvements`, pushed without a PR at the owner's request. A PR into `dev` needs the owner's explicit answer, because it merges by itself once green.
- Component library (`ui/`): the Guides, the Foundations pages and every atom, molecule, organism and template follow the component docs standard: Tailwind utilities, a Docs page, stories per state, its own test file, `ref` and native attributes.
- `legacyPages` in `ui/tests/docs-rules.ts` is empty. Plan and status: `ui/docs/roadmap.md`.

## What the last change did
- Rebuilt the nine templates and removed their `w-*` classes. `AppShell` gained `layout` and `mainId`; `DashboardPage`, `ListDetailPage`, `ArticlePage` and `ProfilePage` split by their own width.
- Updated `ui/CHANGELOG.md`, `ui/docs/components.md` and `ui/docs/roadmap.md`.

## Verified
- Types, lint and 1326 unit tests (the docs rules and the templates; not the full suite).
- Browser checks (accessibility and overflow) of `AppShell`, `ModulePage`, `DashboardPage`, `ListDetailPage` and `ArticlePage`. The `AppShell` example changed after that run.

## Pending
- Browser checks of `ListingPage`, `ProfilePage`, `LegalPage` and `AuthPanel`, and a look at their pages.
- The full unit and browser suites, the reference images of the templates (`pnpm run test:visual:update`) and the `web` checks with the new library.
- Next stage: the app adopts the rebuilt components.
- Meta Lead Ads, from an earlier change: configure the app secret, verify token, Page ID, Page access token and form-to-product mapping in HTTPS staging, subscribe the Page to `leadgen` and verify a provider test lead. Its tests were not run.
