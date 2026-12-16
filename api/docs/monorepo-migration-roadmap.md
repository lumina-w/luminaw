# Roadmap: monorepo migration (okroot pilot, Mi Kairo, TerraCore, Lúmina W)

Single source of truth of the migration for every repo and session (owner decision, 2026-12-11). Until 2026-12-15 it was a local file without git (`~/Projects/luminaw/roadmap-monorepo.md`); it moved here so it can be managed from any machine. The plans in `~/.claude/plans/` are no longer a reference. Each product session proposes changes through a PR to this file.

## Status

- Plan approved by the owner on 2026-12-11. Dates per product: pending from the owner.
- okroot migrates end to end, up to production, first.
- Mi Kairo, TerraCore and Lúmina W apply no code until the owner reviews the okroot results.
- Phase 0: standard merged (engineering-standards #148, release v3.1.0, 2026-12-11). Agents `docs_path`: lumina-w/agents #171 merged (2026-12-11). Internal docs rule: engineering-standards #149 merged (2026-12-11).
- Owner decision (2026-12-11): **one single PR per repo for the whole migration**. Each phase is committed and pushed to the same branch per repo; the PR is opened only at the end. okroot-back: branch `chore/monorepo-prep` (PR #222 closed because of this). Replaces "one PR per step" of Phases 1 to 7.
- Owner decision (2026-12-11): internal docs tied to the code stay in the product monorepo (`api/docs/` contract and roadmap, `deploy/` runbook); only business and historical material goes to Lúmina OS. Replaces `internal/` of the Lúmina W monorepo. Standard: engineering-standards #149.
- okroot migration branches (no PR until the end): okroot-back `chore/monorepo-prep`, okroot-front `chore/toolchain-node24-pnpm11`, okroot-page `chore/toolchain-pnpm11-node24`, luminaw-os-back `docs/okroot-monorepo-migration`.
- okroot Phase 2 (2026-12-11): done in `chore/monorepo-prep` (api/, deploy/, ci.yml with `gate`, cd.yml, release.yml `api-v*`, docs), pushed without a PR. Logical clash with okroot-back #219 (`apps/catalog/` at the root, red checks): when it lands in `dev`, merge `dev` into the branch and move `apps/catalog/` to `api/`.
- okroot Phase 4 (2026-12-11): workspace root (pnpm 11.10.0, turbo, lefthook, command catalog) in `chore/monorepo-prep`, pushed. The api scripts run in the container (`scripts/api-container.sh`), not with uv on the host. `api/openapi.yaml` regenerated (commit a412f62): JWT scheme registered, 0 warnings, drift test in CI.
- okroot Phase 0.9 done (2026-12-11; front PRs closed by the owner): the 4 repos with `dev == stg == main` (promotion PRs back #224, front #240, page #180, docs #126, merged by the owner). The `main` CD of okroot-back failed in Trivy (libc CVE-2026-136270) and did not deploy; the fix (#225) is in `dev` and reaches `stg` with the daily promotion. The owner decided not to wait for prod: nobody uses the product yet. The old PRs are still open (front 14; the agent has no permission to close them).
- okroot Phase 5 done (2026-12-11) in `chore/monorepo-prep` (pushed, no PR): import of front `main` frozen at 9253841 plus its unmerged commit `chore/toolchain-node24-pnpm11` (b1ac0a3), cut 2026-11-09 (f919380 and three older parents cut), 636 commits, one root, `web/` tree identical to the source (commit 629379b). The rehearsal commits (e2e4ec2, 80f11e2) reapplied without conflicts, and `.gitleaksignore` with 4 test false positives (f7df8c1). Verified: frozen install, web lint/typecheck/337 tests/build, gitleaks over 500 commits with no findings. Unmerged front branches the import does not bring: `fix/bottom-nav-visibility`, `chore/refresh-brand-icons`, `docs/roadmap-android-icons` (published, no PR) and uncommitted changes in the main front clone. Local branch `chore/rehearse-import-web` superseded (can be deleted). Pending from the owner: `VITE_*` variables (said to be copied, not verified), Actions access to `okroot-web`, required check `gate`.
- okroot Phase 6 done (2026-12-11) in `chore/monorepo-prep` (commits cad83d5, which only records the moves because a hook blocked the `git add`, and f410abd, which completes the wiring; no force push): `ui/` = `@okroot/ui` 1.0.0-rc.0, 24 generic components and the Tailwind v4 theme (`@okroot/ui/theme.css`); BackButton, BottomNav, VerdictCard and MealAccordion stay in web; web's `@/shared/ui` re-exports `@okroot/ui`; `@source` points at `ui/src`; the web Dockerfile copies `ui/`; CI `ui / verify`, and web is re-verified on ui changes; CD rebuilds web with ui. Verified: lockfile without version changes, ui 5 tests + web 332, build, ui classes in the web CSS, Docker image. Pending: Storybook (port 6016), parent-relative imports inside ui (the path standard asks for aliases; `@/` would clash with web's, option: `#` subpath imports).
- okroot Phase 7 done (2026-12-12) in `chore/monorepo-prep`: page imported (4d2ec8d, `main` 8ace7c6 + its branch `chore/toolchain-pnpm11-node24`, 600 commits, identical tree) and folded in (e66d475: `page` workspace package with its lockfile resolutions, `page / verify` in CI, guides pointing at the root, README with Root Directory `page` and `turbo-ignore`); docs imported (b8f2531, `main` 2c5b6f2, 552 commits) and folded in (f779d31: no site yet, README, pointer guides and the site item in `docs/roadmap.md` remain; not a workspace package). gitleaks with no findings in both. Verified: frozen install, `astro check` 0 errors, build of 26 pages. Pending from the owner: relink page on Vercel (Root Directory `page`, Ignored Build Step `npx turbo-ignore`) when the PR reaches `main`; close the open PRs of page (7) and docs (5); disable Renovate or archive okroot-front, okroot-page and okroot-docs (in front, Renovate merged 2 lockfile bumps into `dev` after the cut: @tanstack/react-query 5.108.7 and radix-ui; they do not enter the monorepo, Renovate redoes them there).
- Pause 2026-12-12 00:30 COT. okroot-back branch `chore/monorepo-prep` at 9d2a6ab, pushed, no PR (the closed #222 is an old plan). Status and pending items also in the repo: `api/docs/roadmap.md`, section Monorepo migration (Status, Next, Waiting on the owner). On resuming: `git fetch`, merge `dev` into the branch (brings #225 libc), review #219; then open the single PR to `dev`. Not touched yet: Mi Kairo, TerraCore, Lúmina W.
- 2026-12-12 10:30 COT: `dev` merged into `chore/monorepo-prep` (09b5b44, brings #225; the libc fix lands in `api/Dockerfile`). Verified locally: JS lint/format/typecheck/tests/build, api ruff/format/db:check/openapi:check/583 tests, api image with libc6 deb13u6. #227 was opened too early and closed (the owner repeats: one single PR at the end of ALL the work; until then only commit and push). The #227 CI was all green, `gate` included. To merge the final PR the owner changes the required check of `dev` to `gate`.
- 2026-12-12 11:05 COT, ui follow-ups in `chore/monorepo-prep` (pushed, no PR): `#ui/*` imports through package.json `imports`, one entry per folder with extension, and ESLint forbids relative ones (1fae0c6); Storybook 10 on port 6016 with one story per component and a build in `ui / verify` (cee52f7). Separate fix (3cb5a91): `@hookform/resolvers` took the zod 4 of `@astrojs/sitemap` depending on install order and broke the web typecheck locally; `packageExtensions` gives it web's zod. Pending for ui: attach the Storybook to every `ui-v*` release.
- 2026-12-12 11:38 COT: per-component releases (a6380a7): `api`, `web`, `ui`, `page` and `docs`; every `ui-v*` carries the Storybook as an asset. The title of the single PR must be `feat(core): ...` so that web, ui and page get their first release. Docs site (f2bb8e9): Astro with `@okroot/ui`, `docs / verify` with an axe audit, unpublished (Vercel, domain and DNS belong to the owner). Unported branches of okroot-front and okroot-page reviewed.
- 2026-12-12 11:53 COT: owner approved porting. Done: brand icons (c02c0ee), bottom bar on `/payments/success` (9446f32), the standard's local ports `app.okroot.localhost:5175`, `page.okroot.localhost:4322`, `docs.okroot.localhost:4403`, api on `api.okroot.localhost:8002` (cdc1db2). Old clones intact until retirement. Only #219 and the single PR remain on my side.
- 2026-12-12 single PR opened by owner order: lumina-w/okroot-back#228 (`feat(core): turn okroot-back into the okroot monorepo`). CI all green including `gate` and the new jobs; `review / Claude Code Review` fails without running (not required). Auto-merge armed, BLOCKED by code owner review (it changes `.github/workflows/`): waits for owner approval. Once in: bring the servers up from `dev`.
- 2026-12-12 local: clones okroot-front, okroot-page and okroot-docs deleted (everything was pushed or ported; the front `.env` copied to `web/.env` of the monorepo). okroot-back moved to `~/Projects/luminaw/products/okroot` (git repo at the root of products), worktrees repaired. Renaming `lumina-w/okroot-back` to `lumina-w/okroot` on GitHub: done by the owner (the agents App gets 403); afterwards I update the remote and the repo references.
- 2026-12-12: owner renamed to `lumina-w/okroot` and left okroot-docs private and archived. Local remote updated; repo references updated (2e68267). okroot-front and okroot-page remain public and active: archive and make page private after relinking Vercel, front after taking #228 to production.
- 2026-12-12: owner archived and made page and front private; I closed their 16 open PRs and deleted the local branches `chore/rehearse-import-web` and `fix/promote-stg-main`. `review / Claude Code Review` fails on #228 without calling the model, also with a new token; cause unconfirmed (probably size). Not required: checked on the next normal PR (noted in `api/docs/roadmap.md`).
- 2026-12-12 12:33 COT: #228 merged into `dev` (124be7e) after owner approval and the change of the required check of `dev` to `gate`. Branch `chore/monorepo-prep` and its worktree deleted. Servers brought up from `dev` in the worktree `.agents/worktrees/dev-servers` (detached, with `.env.local` and `web/.env`): api, web, page and docs answer 200 on their standard hosts. Pending from the owner: the `stg` and `main` rules still require `Lint (ruff)`, `Check migrations`, `Tests`, `ci / gate`; change them to `gate` before promoting.
- 2026-12-12 (morning): ui a11y audit done (4850dca): axe WCAG 2.2 AA over the 59 stories of the built Storybook, open states included, in `ui / verify`. Fixed 3 real failures that also affect web (fa3227e): BarChart bars, name of the DatePickerModal trigger (2.5.3) and the calendar's `role="grid"` without rows. #219 still open and red: when it lands, merge `dev` into the branch and move `apps/catalog/` to `api/`.
- TerraCore starts 2026-12-12 12:10 COT by owner decision, without waiting for okroot. Single branch `chore/monorepo-prep` in terracore-back (worktree `.agents/worktrees/chore-monorepo-prep`), commit and push per phase, no PR. Decisions: web/page/docs are imported from the tip of `dev` (== `stg`), last month; base `api-v0.1.0` (the only tag is `v0.1.0-backend-stable`, `v1.0.0`/`v1.1.0` do not exist), jumps to `1.0.0` on the first release to `main`. Corrections to the TerraCore paragraph: `deploy/` already exists (wrapper `terracore-deploy`), front npm only and Node 20, CI on engineering-standards v1.15.8, image `ghcr.io/${{ github.repository }}` and checkout on the VPS (`TERRACORE_REPO_PATH`).
- TerraCore 2026-12-12 13:30 COT, phases 1, 2, 4, 5, 6 and 7 done in `chore/monorepo-prep` of terracore-back (tip add7e0d, **local commits only, no push or PR**: the local `pre-push` hook in `.git/hooks` assumes `backend/` and a venv and rejects the push; waits for an owner decision). Done: api on uv and `backend/` -> `api/`, `deploy/` gathered, `ci.yml` with `gate`, single `cd.yml` (images `terracore-api` and `terracore-web`, entry point with two digests, `deploy-on-dispatch.yml` removed), `release.yml` with api, web, ui, page and docs; root pnpm 11.29.0/turbo/lefthook; imports from `dev` with cut 2026-11-12 and identical tree: web (front 27fff86, 871 commits), page (f72a3b3, 568), docs (4042cf8, 603); `ui/` = `@terracore/ui` 0.1.0 (46 generic components, Tailwind v4 theme, `#ui/*` imports, Storybook 6019 with 26 stories). Verified locally: api 3370 tests before the imports and 86 of deploy/compose after, ruff, black, migrations, OpenAPI; web lint/typecheck/2913 tests/build and image; ui lint/typecheck/tests/Storybook; page and docs lint/astro check/tests/build; `pnpm audit` with no highs. Not run: Playwright E2E of page and docs, shellcheck, actionlint, gitleaks, real CI. Pending items and owner actions: `api/docs/roadmap.md` section Monorepo migration and `deploy/DEPLOYMENT.md` (Moving to the monorepo layout).
- TerraCore 2026-12-13 11:14 COT, **monorepo merged into `dev`** (lumina-w/terracore-back#438, merge 057a3da; owner changed the required check of `dev` to `gate`). Real CI green except CodeQL (7 alerts of earlier code, renamed to `api/`) and Claude Code Review (agent error), neither required. Local `pre-push` hook of the clone updated to the new layout. Local work of the old clones backed up in branches (`terracore-front` chore/backup-local-dev-proxy-on-dev and chore/backup-stash-session-hooks, `terracore-page` feature/waitlist-form, `terracore-docs` chore/backup-local-docs-port); security audit of module 1 in lumina-w/luminaw#285. Missing: `stg` and `main` still have the old required checks; promotion `dev -> stg -> main` (the first deploy requires reinstalling `terracore-deploy` on the VPS); move the clone to `products/terracore` and delete the front/page/docs clones; redo PRs #290 to #294 on `api/`.
- TerraCore 2026-12-15 local, by owner order: clone moved to `~/Projects/luminaw/products/terracore` (like okroot and Mi Kairo), worktrees repaired; clones terracore-front, terracore-page and terracore-docs deleted after backing them up in `products/.legacy/terracore` (`--all` bundles, the 20 uncommitted changes of page, local `.env` files and the `.env` files of the old `backend/` folder). PRs #290 to #294 redone on `api/` in a single branch, lumina-w/terracore-back#458 (full suite, 3535 tests, green). Obsolete PRs closed: #307, #374, #353, #354, #390; branches `fix/animal-kpis-scope` and `fix/ghcr-login-file-store` deleted. `ui` (#454) in `dev`. Everything local pushed to GitHub before the owner's machine change: the 6 stashes of the clone as `chore/backup-stash-*` in terracore-back, the uncommitted page changes as `chore/backup-uncommitted-local-changes` in terracore-page. Missing: rename the repo to `lumina-w/terracore` (owner), archive terracore-front/page/docs (owner), decide #313, `docs/roadmap-local-tooling-gaps` and `security/terracore-audit-module-1` (already in lumina-w/luminaw#285).
- TerraCore 2026-12-15 12:03 COT: lumina-w/terracore#458 (port of #290 to #294) merged into `dev`; #313 closed. Owner renamed `terracore-back` to `lumina-w/terracore` and archived terracore-front, terracore-page and terracore-docs. Repo references updated in lumina-w/terracore#459. The runner group `terracore-deploy` did not follow the rename: it now allows only `cd-staging.yml@refs/heads/stg` and `cd-production.yml@refs/heads/main` of `lumina-w/terracore`, because GitHub refuses a workflow that does not exist at that ref. Missing: required checks of `stg` and `main` to `gate`; promotion `dev -> stg -> main`, and on each step the owner adds `cd.yml@refs/heads/<branch>` to the runner group and re-runs the queued `deploy` job (the first deploy also reinstalls `terracore-deploy` on the VPS); backup to R2 and deletion of the archived repos after the 2-week window.
- Lúmina W starts 2026-12-12 by owner order, in parallel and without touching okroot. Single branch `chore/monorepo-migration` in luminaw-os-back (worktree `.agents/worktrees/chore-monorepo-migration`, from `dev`), pushed, no PR until the owner says so. Done: Node 24/pnpm 11.10.0, Django to `api/`, internal docs to `api/docs/` and runbooks to `deploy/docs/`, pnpm/turbo/lefthook root, `ci.yml` with `gate`, last-month imports (identical tree, gitleaks clean) of web (os-front `dev` c7eede3), ui (w-ui `main` a0f9c61 -> `@luminaw/ui` 3.10.0 private, tarball per `ui-v*`), page (`dev` dcd2941), docs (`dev` cca1768, public site only) and blog (`dev` 1d6d58e, no w-ui in `dev`); unified CD with images `luminaw-api`/`luminaw-web` (old ones for rollback through `API_IMAGE_REPOSITORY`/`WEB_IMAGE_REPOSITORY`). Verified locally: 611 api tests, lint/typecheck/test/build of web, ui (Storybook), page and blog, web image serving 200. Inventory and owner actions: `api/docs/monorepo-inventory.md`. 2026-12-12 13:00 COT: re-sync without changes (no source repo moved), absorbed #269 (standards v3.1.1), per-component release flow (`release.yml`, tarball and Storybook in every `ui-v*`). Single PR opened: lumina-w/luminaw-os-back#273, all checks green including `gate` except `review / Claude Code Review` (fails on start, no cost; cannot be re-run with the App). Auto-merge armed; BLOCKED by code owner review (workflows). Then: dev -> stg automatic, stg -> main and the owner's cutover actions (`api/docs/monorepo-inventory.md`).
- 2026-12-12 14:27 COT: #273 merged into `dev` (3c3e792); repo renamed to `lumina-w/luminaw`, source repos archived, `gate` added as required (owner). lumina-w/agents#175 merged (v6.1.1, review of the Apps' PRs). Branch and worktree deleted. Missing: dev -> stg, stg -> main (owner), base tags and Vercel after main, `npm deprecate` (owner), close obsolete PRs #262-#267, #269, #270-#272.

## Context

Each product lives today in 4 to 6 repos with their own branches, CI, releases and deploys. The owner wants one monorepo per product, one folder per component, the same branch, commit and release flow, **per-component versioning**, the same deploy targets (page and docs on Vercel, api and web on the VPS) and the UI library consumed inside the repo, unpublished but versioned.

Owner decisions (2026-12-11):
- okroot is the pilot; one plan for the 4; this session owns the plan and the single PR to engineering-standards; luminaw, Mi Kairo and TerraCore review.
- **No new repos**: the monorepo is each product's back repo, restructured and **renamed** (`okroot-back` -> `okroot`, `mikairo-back` -> `mikairo`, `terracore-back` -> `terracore`, `luminaw-os-back` -> `luminaw`). The other repos are imported into it and then archived and deleted after the window.
- Folders by function: `api/ web/ ui/ page/ docs/` (+ `blog/` luminaw) and `deploy/` at the root.
- `ui` library: folder `ui/`, tags `ui-vX.Y.Z`, package `@<product>/ui`, consumed with `workspace:^X.Y.Z`.
- History of the imported repos: last month only. The back keeps its full history (truncating it would force a force push of `dev`/`stg`/`main` of a repo in prod).
- Imported repos: read only for 2 weeks after cutover, then backup to R2 and deletion by the owner.
- Automatic, autonomous releases per component. Turborepo for the scripts. Full command catalog per environment in the standard.
- External consumers of the luminaw ui (wavival-os, wavival.dev): a `pnpm pack` tarball attached to every `ui-vX.Y.Z` release.
- List every consideration of operating a monorepo before migrating (section below).

Prior blocker: engineering-standards' `versioning-standard.md` and `release-standard.md` define one version per repository and published libraries; the shared release workflows fix the tag as `v`+version. The standard changes first.

## Common convention

| Topic | Decision |
|---|---|
| Repo | The back renamed to `lumina-w/<product>`. Never reuse the name `<product>-back` (it breaks GitHub's redirect). |
| Folders | `api/` `web/` `ui/` `page/` `docs/` (+ `blog/`), `deploy/` (prod/stg compose, edge, `deploy.sh`, `ops/`, cron, script tests). Root: `.github/`, `CLAUDE.md`, `AGENTS.md`, `.commitlintrc.json`, `renovate.json`, `CODEOWNERS`, `turbo.json`, `pnpm-workspace.yaml`, `package.json`, `.nvmrc`, `lefthook.yml`. `docs/` is the public site: the internal docs the back has today leave first, to `internal/` of the luminaw monorepo. |
| History | Back: full, `git mv` inside a PR. Imported: only `main` of the last month (graft with `git replace --graft` + `git filter-repo --to-subdirectory-filter <folder>`), merge `--allow-unrelated-histories` in a PR to `dev`. Precondition per imported repo: `dev == stg == main` and no open PRs (otherwise unreleased work reaches `main` on the next promotion). |
| Tags | `<component>-vX.Y.Z`, rc `-rc.N`, same string in git and images. Back: its `v*` tags stay and `api-vX.Y.Z` is added on the same commit; the release tool uses the explicit `api-v` prefix. Imported: tags before the cut are dropped; base tag with the current version; old notes as text in `<folder>/CHANGELOG.md`. |
| Branches | One `dev -> stg -> main`; automerge-dev, promote-dev-to-stg, validate-pr-base, merge commits, the owner does `stg` and `main`. No `hotfix/*` branches: fast lane `dev -> stg -> main`, feature flags or revert in `dev` for what is not ready. |
| Commits | Conventional Commits with the current scopes. Component = path touched. |
| Release | Push to `stg` -> rc per component with changes; push to `main` -> tag, GitHub Release, PR `chore(release): <component>-vX.Y.Z` to `dev` with CHANGELOG and version, and `docs/versions.json`. Release PRs serialized (concurrency per repo). No `workflow_dispatch` with a version. |
| Version | Manifest of each folder (`pyproject.toml` `[project] version`, `package.json`) + `<folder>/CHANGELOG.md`. Product version in `docs/versions.json`: bumps with the largest increment among its components' releases. |
| UI | `@<product>/ui`, `workspace:^X.Y.Z`, not published; Storybook per release; touching `ui/` runs web, page (+ blog). |
| JS | pnpm workspace, one lockfile, Node 24, pnpm 11.x; isolated `node-linker` by default, no `shamefully-hoist` (Tailwind 3/4 and Astro versions coexist). |
| API contract | `api/openapi.yaml`; docs renders it if public; web generates types from it. Vendored contracts in `api/contract/`. |
| Docker | `<folder>/Dockerfile`, root context, `.dockerignore` per target. Images `<product>-api`/`-web` (the `-back`/`-front` ones are kept during the window for rollback). Root `compose.yml` for local. |
| CI | One `ci.yml` with change detection and jobs per component; `gate` `if: always()` as the only required check; ruleset updated in the same PR as the restructure. |
| CD | One `cd.yml`: build -> Trivy -> push by digest only of what changed, one deploy to the VPS runner with both digests; environments per component; `repository_dispatch` goes away. Docker layer cache in GHCR from the start. |
| Secrets | In protected `staging`/`production` environments; own runner only for deploy jobs. Secrets of the imported repos with the same name and a different value are renamed per component. |
| Vercel | Projects relinked when the import PR reaches `main`; Root Directory = folder; Ignored Build Step with `npx turbo-ignore`; settings captured beforehand. |

## Command catalog (goes to engineering-standards)

Destination: a new standard document (`docs/engineering-standard/monorepo-commands.md`) plus a template `package.json` + `turbo.json` + `deploy/*.sh`. Every monorepo copies it as is: the names are the same in the 4 products. Each monorepo's README has the table and `pnpm run help` prints it (`scripts/help.mjs` reads the scripts and their description). Every component script is declared in `turbo.json` with its `inputs`/`outputs` (also those of `api/`, which Turbo does not infer in Python).

Rules:
- Everything runs from the root. A component is chosen with `--filter=<component>` (or `pnpm --filter <component> <script>`). Arguments for the underlying tool go after `--`.
- Every component implements the same names; if one does not apply, the script exists and prints "not applicable" with exit 0 (so `turbo run X` never fails over a missing script).
- `api/package.json` is a wrapper without dependencies: its scripts call `uv run ...` or `docker compose`.
- Destructive commands (`*:reset`, `infra:nuke`) ask for confirmation and refuse to run if `APP_ENV` is not `local`.

### 1. Local: setup

| Command | What it does | Underneath |
|---|---|---|
| `pnpm run setup` | First start on a clean clone | `corepack enable`, `pnpm install --frozen-lockfile`, `uv sync --project api --frozen`, copies `.env.example` to `.env` if missing, `docker compose pull`, installs git hooks (lefthook) |
| `pnpm run doctor` | Checks versions and ports | Node from `.nvmrc`, pnpm from `packageManager`, `uv`, Docker, ports from `rules/environments.json` free |
| `pnpm run clean` | Deletes artifacts | `turbo run clean` (`dist/`, `.astro/`, `coverage/`, `.pytest_cache/`) and `.turbo/` |
| `pnpm run help` | Lists every command with its description | `node scripts/help.mjs` |

### 2. Local: running servers

| Command | What it does |
|---|---|
| `pnpm run infra:up` / `infra:down` / `infra:logs` | db (Postgres), redis and mailpit in Docker |
| `pnpm run infra:nuke` | Takes infra down and deletes volumes (destructive, local only) |
| `pnpm dev` | infra + api (`runserver` with autoreload) + web (Vite HMR) in parallel |
| `pnpm dev --filter=<api\|web\|ui\|page\|docs>` | One component alone; `ui` opens Storybook |
| `pnpm run dev:stack` | Full stack with the production Docker images built locally (parity with stg) |
| `pnpm run dev:workers` | api Celery worker + beat (if the product has them) |
| `pnpm run stop` | Stops all of the above |

### 3. Local: tests

| Command | What it does |
|---|---|
| `pnpm test` | Unit + integration of every component |
| `pnpm run test:unit` | Unit only. api: `pytest -m "not integration"`; web/ui/page/docs: `vitest run --project unit` |
| `pnpm run test:integration` | Integration only. api: `pytest -m integration` against the local infra (real db/redis); web: Vitest with MSW over `api/openapi.yaml`; ui: render of composed components |
| `pnpm run test:e2e` | Playwright against the local stack (`dev:stack` or `dev`) |
| `pnpm run test:e2e --filter=web -- --ui` | Playwright in interactive mode |
| `pnpm run test:watch --filter=<c>` | Watch: Vitest watch in JS; `ptw` (pytest-watcher) in api |
| `pnpm run test:coverage` | Coverage per component with the standard's threshold |
| `pnpm run test:affected` | Unit + integration of only what changed against `origin/dev` (plus dependents: touching `ui` runs web and page) |
| `pnpm --filter api test -- tests/farms/test_api.py::test_create` | One api test |
| `pnpm --filter web test -- src/features/x.test.tsx -t "name"` | One JS test |
| `pnpm run test:e2e -- --grep "login"` | One e2e |
| `E2E_BASE_URL=https://<stg> pnpm run test:e2e` | e2e against staging (read only, test user) |

### 4. Local: quality

| Command | What it does |
|---|---|
| `pnpm run lint` / `lint:fix` | ESLint in JS, `ruff check` in api |
| `pnpm run format` / `format:check` | Prettier in JS, `ruff format` in api |
| `pnpm run typecheck` | `tsc`/`astro check` in JS, `mypy` in api |
| `pnpm run check` | lint + format:check + typecheck + test:affected: the same as the CI gate; run before every push |
| `pnpm run audit` | `pnpm audit --prod` + `uv run pip-audit` + local gitleaks |

### 5. Local: dependencies

| Action | JS (web, ui, page, docs) | Python (api) |
|---|---|---|
| Add | `pnpm --filter web add <pkg>` (`-D` for dev) | `pnpm --filter api run deps:add -- <pkg>` = `uv add --project api <pkg>` (`--dev`) |
| Remove | `pnpm --filter web remove <pkg>` | `pnpm --filter api run deps:remove -- <pkg>` = `uv remove` |
| Update one | `pnpm --filter web update <pkg> --latest` | `pnpm --filter api run deps:upgrade -- <pkg>` = `uv lock --upgrade-package <pkg>` |
| See outdated | `pnpm outdated -r` | `uv tree --outdated --project api` |
| Why is it here | `pnpm why <pkg>` | `uv tree --invert --package <pkg>` |
| Root tool | `pnpm add -Dw <pkg>` | n/a |
| Internal library | `pnpm --filter web add @<product>/ui@workspace:^` | n/a |

Routine updates are done by Renovate (one group per component); by hand only one-off ones.

### 6. Local: database, API and contract

| Command | What it does |
|---|---|
| `pnpm run db:migrate` | `manage.py migrate` |
| `pnpm run db:makemigrations -- <app>` | Generates migrations |
| `pnpm run db:check` | Fails if there are migrations left to generate (also in CI) |
| `pnpm run db:seed` | Development data and the product's fixed accounts |
| `pnpm run db:reset` | Drops and recreates the local database + migrate + seed (destructive, local only) |
| `pnpm run db:shell` | `psql` inside the container |
| `pnpm run db:dump` / `db:restore -- <file>` | Backup and load of the local database |
| `pnpm run api:manage -- <command>` | Any Django command |
| `pnpm run api:shell` | `manage.py shell` |
| `pnpm run api:openapi` | Regenerates `api/openapi.yaml` |
| `pnpm run api:openapi:check` | Fails if the contract is out of date (CI) |
| `pnpm run web:types` | Generates web types from `api/openapi.yaml` |

### 7. Local: build, Docker and release

| Command | What it does |
|---|---|
| `pnpm build` / `pnpm build --filter=<c>` | Production build |
| `pnpm run docker:build -- api\|web` | Local image identical to the CD one (root context) |
| `pnpm run docker:scan -- api\|web` | Trivy over the local image |
| `pnpm run storybook:build` | Static Storybook of ui |
| `pnpm run release:dry -- <c>` | Computes a component's next version, tag and CHANGELOG without publishing anything |

Commits: lefthook runs `format` on staged files and commitlint on `commit-msg`; there is no manual release command.

### 8. CI (GitHub Actions)

| Step | Command |
|---|---|
| Install | `pnpm install --frozen-lockfile`, `uv sync --project api --frozen` |
| Quality + unit | `turbo run lint typecheck test:unit --affected` |
| Integration | `turbo run test:integration --affected` with Postgres/Redis services |
| Contract and migrations | `pnpm run api:openapi:check`, `pnpm run db:check` |
| Build and images | `turbo run build --affected`; `docker build` of api/web only if they changed |
| e2e | `pnpm run test:e2e` against the stack brought up on the runner |
| Security | gitleaks, CodeQL (python + js), `pnpm run audit`, Trivy |
| Gate | `gate` job with `if: always()`: the only required check |

### 9. Staging and production (VPS)

Run by CD; by hand only the owner or ops, on the VPS, from `deploy/`. All take `--env stg|prod`.

| Command | What it does |
|---|---|
| `deploy/deploy.sh --env <e> [--api sha256:<digest>] [--web sha256:<digest>]` | Deploys by digest (an omitted component keeps the current one), runs migrations before the switch, health check and automatic rollback on failure |
| `deploy/rollback.sh --env <e> --component api\|web --to <tag or digest>` | Returns a component to an earlier version |
| `deploy/status.sh --env <e>` | Version, tag and digest each component runs |
| `deploy/health.sh --env <e>` | `GET /api/v1/health/` and `/version.json` |
| `deploy/smoke.sh --env <e>` | Smoke tests after the deploy (CD always runs it) |
| `deploy/logs.sh --env <e> <service> [--follow]` | Logs of api, web, nginx, workers |
| `deploy/migrate.sh --env <e> [--plan]` | Migrations (with `--plan` only shows them) |
| `deploy/manage.sh --env <e> -- <command>` | One-off Django command (audited) |
| `deploy/backup.sh` / `restore.sh --env <e> <file>` | Backup and restore of Postgres and media (what `ops/` is today) |

### 10. Vercel (page, docs)

Automatic preview per PR and prod deploy on reaching `main`. Owner: `vercel rollback <deployment> --scope lumina-w` and `vercel logs <url>`. Ignored Build Step with `npx turbo-ignore` (it understands that touching `ui` affects page).

## Phases

### Phase -1: local spike (temporary clone of okroot-back, no push)
1. `git mv` to `api/` + `deploy/` and import of front `main` (one month, graft + filter-repo) through a merge in `dev`; check that promote-dev-to-stg and validate-pr-base accept the history and that the base tags stay reachable from `dev`, `stg` and `main` after promoting.
2. Release dry run with `api-v*` next to the existing `v*` and rc on `stg`.
3. `turbo run --affected` with the `uv` wrapper; `ui` drags web and page along.
4. Inventory of integration tests (none marked today) and standard definition of unit / integration / e2e and coverage per component.
5. Current inputs of the shared workflows (`shared-ci-django`, release, codeql, security).
6. `git filter-repo --analyze` on each imported repo (large binaries).

### Phase 0: standard (one PR, this session drafts it, the other 3 review)
- "Monorepo products" section in the versioning/release standards, marked **pilot**, final after the okroot cutover: the convention above, mandatory expand/contract rule, internal library, history.
- `docs/engineering-standard/monorepo-commands.md` + templates.
- `rules/environments.json` and `repo-metadata.json` with a monorepo shape; repo lists, runner allowlist.
- Shared workflows with inputs `component`, `path`, `tag-prefix`, `changelog-path`, `version-file`, `image-name`, `working-directory`; serialization of release PRs.
- `lumina-w/agents`: dev-agent/qa-agent with `docs_path: docs`.

### Phase 0.9, per product: full promotion to prod (owner)
The precondition `dev == stg == main` in each repo to import is not met today, and meeting it is a **release to production**, not a formality:
- okroot: in the 4 repos `dev == stg`, but `stg` is ahead of `main` (back 46 files, front 32, page 28, docs 22). Open PRs: back 17, front 14, page 7, docs 5.
- Mi Kairo: back `stg` 365 commits ahead of `main`; front, page and docs with `dev` hundreds of commits ahead of `stg`.
- Lúmina W: `dev`, `stg` and `main` differ in luminaw-os-back.
Steps: drain or close PRs, promote everything to `stg`, verify on stg, the owner does `stg -> main` by hand in each repo, verify in prod (health, `/version.json`, smoke). Only then is the repo to import frozen.
- Applies **to the back too** before Phase 2 (exit criterion of Phase 1): the restructure never travels together with another pending promotion, so that a rollback can separate them (Mi Kairo: the pending promotion changes the deploy from SSH + checkout to runner + `mikairo-deploy`).
- Each freeze of Phases 5 and 7 is in practice "promote everything to prod and verify": the dates budget for it.

### Phase 1, per product: preparation in the back (normal PRs)
- Internal docs out of `docs/` (frees `docs/` for the public site). Destination: `internal/` in the luminaw monorepo (not `handbook/`: luminaw-os-back already has a Django app `handbook` that stays in `api/handbook/`).
- Toolchain: Node 24, pnpm 11, api to `uv`, `[project] version` in `pyproject.toml`; the same in the repos to import (npm -> pnpm where needed).
- Inventory: secrets/vars and their name collisions, rulesets and reviewers, GitHub Apps access (Claude, Renovate, Vercel, CodeQL), OIDC policies with `repo:lumina-w/<repo>`, GHCR packages, Vercel settings, runners, links to the repo (footer, docs, `repository`, badges, org profile), references by name in agents/standards/Lumina OS/memory, image variables and VPS wrappers (`API_IMAGE_REPOSITORY`, `FRONT_IMAGE_REPOSITORY`, `/usr/local/sbin/mikairo-deploy`, `luminaw-os-deploy`, rollback), local worktrees/branches/stashes.

### Phase 2: restructure of the back (one PR)
`git mv` to `api/` and `deploy/` (commit order: first the Django project to `api/`, then move docs; in luminaw `api/handbook/` is a Django app and the internal docs go to `internal/`); new CI with `gate`, CD and deploy paths updated in the **same PR**. The ruleset does not travel in a PR: the owner changes the required check of `dev` to `gate` (or removes it temporarily) right before the merge, otherwise the PR stays blocked by the old checks. The rename keeps issues, PRs, secrets, environments, rulesets and the VPS runner (no re-registration); the GHCR package `-back` stays linked to the repo and the new `-api`/`-web` need Actions write permission. On reaching each environment: `git pull` on the VPS wherever there is a checkout, `deploy/install-cron.sh`, `deploy.sh --dry-run`; check the nightly backup the next day.

### Phase 3: rename the repo
With Phase 2 in `main` and stable: update OIDC first, `gh repo rename`, then local and VPS remotes. References (agents callers, standard lists, runner allowlist, repo-metadata, Lumina OS, memory, links to `<repo>/docs/`) are updated **once** after the rename, in one PR per repo, covering both the docs move and the new name (the redirect is a fallback, not configuration).

### Phase 4: workspace root
`pnpm-workspace.yaml`, `turbo.json`, `package.json`, lefthook, `compose.yml`, command catalog.

### Phase 5: import web
Freeze only the front repo (`dev == stg == main`, no PRs); PR `chore/import-web` with the merge of the last month of `main` + regenerated `.gitleaksignore` (new SHAs and paths) + unified CD + `-api`/`-web` images and the VPS `.env`/compose. The old front keeps deploying by dispatch until the unified CD reaches `main`.

### Phase 6: `ui/`
Create `ui/` and move tokens/components from `web/` (or import the existing library: Mi Kairo `kairo-ui`, Lúmina W `w-ui`, same procedure as Phase 5).

### Phase 7: import page and docs (+ blog)
One at a time, same procedure; Vercel is relinked when the PR reaches `main`; "edit this page" links, footer and `repository` in the same PR.

### Phase 8: retirement
Imported repos archived for 2 weeks; `gh issue transfer`; encrypted bundle in R2; the owner deletes the repos and the old GitHub Packages/GHCR packages; `npm deprecate` on w-ui; old local clones deleted once their work has landed; one clone of the monorepo with `.agents/worktrees/`.

**Rollback per step**: revert the PR in `dev` and promote; the imported repos stay intact until archived, so they can deploy again with their old images, Vercel relinked and the runner returned.

Order: Phase -1 -> Phase 0 -> okroot -> Mi Kairo -> TerraCore -> Lúmina W. Each product has a date, an owner and a done criterion (prod served from the monorepo, one automatic release per component, window closed, imported repos deleted); dates with the owner on approval.

## Considerations of operating a monorepo

| Area | What can happen | What we do |
|---|---|---|
| History | Uneven `blame`/`bisect` (back full, imported one month); CodeQL/Dependabot alerts reopen on new paths; links to old PRs die on deletion | Bundle in R2; one alert triage; CHANGELOG with the earlier history |
| History | `.gitleaksignore` with old fingerprints makes gitleaks fail | Regenerate in every import PR |
| Coupled promotion | A bug in page holds back an api hotfix | Fast lane, feature flags, revert in `dev` |
| Joint deploy | api and web ship together, rollback per component | expand/contract migrations |
| GitHub | Rename breaks references; OIDC `sub` changes; old required checks block PRs; Apps without access | Phase 1 inventory; ruleset in the restructure PR |
| Security | Every secret in a public repo with its own runner | Protected environments; runner only for deploy |
| CI | Skipped jobs leave checks pending; multi-component PRs are slow | `gate`; per-component PRs; Docker cache; Turbo remote cache after measuring the pilot |
| VPS | Moving `deploy.sh`/`ops/` silently breaks the deploy or the backup cron | Same PR + checklist on the VPS + backup check |
| Docker | Root context copies the whole repo | `.dockerignore` per target; Trivy |
| Vercel | Every push triggers builds; relinking loses env vars or the prod branch | `turbo-ignore`; capture and check the settings |
| JS workspace | Hoisting clashes; root configs applied where they should not; one lockfile for everything | Isolated linker; minimal root config; Renovate per component |
| Releases | Several release PRs clash on `versions.json`; back with `v*` and `api-v*` | Serialization; explicit prefix |
| Ownership | Everything in one repo | `component:<c>` labels, CODEOWNERS per folder, issue templates with component |
| Local and agents | Orphan clones and worktrees; hooks and Dev/QA agents assume one repo per component | One clone with `.agents/worktrees/`; update hooks, agents and Lumina OS |
| Process | Freezing several repos slows deliveries | Freeze only the repo being imported |

## Per-product specifics

- **okroot (pilot):** back `okroot-back` (Django at the root: `apps/`, `config/`, `manage.py`) -> `api/`; `deploy.sh`, `ops/`, `nginx/`, prod compose -> `deploy/`; internal `docs/` leaves to luminaw-os-back. No tags: current `0.x` base; api/web/page jump to `1.0.0` on their first release to main (they are in prod), ui and docs on `1.0.0-rc.N`. No library: `ui/` (`@okroot/ui`, Storybook 6016) is born from `web/src/shared/ui` + tokens. `okroot-docs` is internal markdown only: new public site (Astro/Starlight) in `docs/` on Vercel. `deploy-on-dispatch.yml` goes away with the unified CD; `OKROOT_REPO_PATH_*`; `schema.yml` -> `api/openapi.yaml`.
- **Mi Kairo:** `kairo-ui` imported into `ui/` as `@mikairo/ui`, base `ui-v1.1.0`, base CHANGELOG 1.1.0, without its automerge-main or semantic-release; two Storybooks. Deploy through the `mikairo-vps` runner + `/usr/local/sbin/mikairo-deploy` with no checkout on the server (check fixed paths); `deploy/` is already at the back root and does not move; only `backend/` -> `api/`. Back without tags. Single contract `api/openapi.yaml`: in Phase 1 a PR in mikairo-docs adds the ADR that replaces 0012 and leaves `docs/api/openapi.yaml` as a pointer to the back, and from Phase 2 web's `api:sync` reads from the back (never two sources between Phases 2 and 7); mikairo-docs mixes public site and internal material (`VARIABLES.md`, `design/i18n`, ADRs): it is split before Phase 7 (public to `docs/`, ADRs and design to luminaw's `internal/`). The unmerged page branch `feature/design-system-landing` is closed in Phase 1 or rebased onto `workspace:^1.1.0` after Phase 7. kairo-ui: v1.1.0 falls within the one-month window, base tag at the graft root, no consumers to migrate. `test_contract.py` and web's `api:*` change path; `api/contract/internal-commercial/v1`, `catalog/v1` stay. api without a version: `[project] version`; api/web/page (and docs if live) start at `1.0.0`. `backend/Dockerfile` -> `api/Dockerfile`; the `deploy-scripts` job moves with `deploy/`. Extras: unified dev-standards ref, actions@v4, `VITE_APP_NAME` -> "Mi Kairo", kairo.co -> mikairo.co.
- **TerraCore:** no library: `ui/` (`@terracore/ui`) is born with `colors_and_type.css` and the front specs. Back with manual tags `v1.0.0`/`v1.1.0`: they stay, base `api-v1.1.0`; `web-v0.1.0`, `page-v0.0.1`, `docs-v0.0.1`, `ui-v0.1.0`. `backend/` -> `api/`; `deploy.sh`, `deploy-stg.sh`, `ops/` -> `deploy/`; `TERRACORE_REPO_PATH`; prod compose to `terracore-api`/`-web`. api from `requirements/` to `uv`; front with two lockfiles is cleaned first. `shared-ci-django.yml@v4` needs `working-directory`. (Corrected on 2026-12-12 in Status: the only tag is `v0.1.0-backend-stable`, base `api-v0.1.0`.)
- **Lúmina W:** `luminaw-os-back` -> `luminaw`; the root is the Django project (`manage.py`, apps `api/`, `attention/`, `handbook/`...), everything goes to `api/` (leaving `api/api/` and `api/handbook/`); its internal docs (`roadmap.md`, `ipi-program/CHECKPOINT.md`, runbooks, `operations.md`, `products/`) move to `internal/`, also the destination of the other products' internal docs. The GHCR image `luminaw-os-back`, the wrapper `luminaw-os-deploy`, the standard lists, memory and every link to `luminaw-os-back/docs` change. web (os-front, main only), ui (w-ui -> `@luminaw/ui`, tarball per release for wavival-os and wavival.dev before deleting the package), page, docs, blog. `deploy/` includes the shared edge (deployed by hand). Storybook on ui.luminaw.co as a Vercel project. blog moves up from w-ui 1.0.0 in a separate PR. Review `luminaw-docs` (e.g. `secrets-organizacion-*.md`) before importing. Goes last.

## Verification
- Spike (Phase -1) complete before the PR to the standard.
- Import: each folder identical to the source tree; no imported commit earlier than the cut; base tags and the back's `v*` present; promote and validate-pr-base green.
- Scripts: `pnpm run setup && pnpm run check` green on a clean clone; `pnpm dev` brings up api and web.
- CI: a PR only in `page/` runs page + gate; a PR in `ui/` runs ui, web and page; a ui major without raising the range fails the install.
- Release: `fix(api)` under `api/` gives `api-vX.Y.Z-rc.N` on stg and `api-vX.Y.Z` on main, CHANGELOG only in `api/`.
- Deploy: by digest on stg and prod, health 200, `/version.json`, nightly backup checked, rollback drill with an old digest, Vercel previews skip untouched folders.
