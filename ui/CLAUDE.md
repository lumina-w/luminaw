# CLAUDE.md: w-ui

@AGENTS.md

### Critical

- Merging into `main` publishes a public npm release from the commit messages:
  a wrong type or a missing `!` ships the wrong version
  ([release.yml](/.github/workflows/release.yml)).
- Never hand-edit generated files (`src/styles/tokens.css`,
  `src/styles/typography.css`, `src/styles/theme.css`, `src/tokens/token-names.ts`,
  `src/icons/icon-data.ts`); edit `src/tokens/tokens.tokens.json` (or
  `src/styles/theme.base.css` for the hand-written part of the theme) and run
  `pnpm run tokens:build`. The same holds for `src/brands/<brand>/generated/`:
  change the master in `src/brands/<brand>/source/` and run `pnpm run brand:build`.
