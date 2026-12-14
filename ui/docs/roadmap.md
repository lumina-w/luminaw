# Roadmap

Everything w-ui still has to cover, from the inventory of wavival.dev, Lúmina W page, Blog W and
Lúmina W OS (front and Django templates). wavival.dev and Lúmina W page go first. Done items
leave this file and get their section in [components.md](/docs/components.md).

## Contents

<!-- toc -->

- [Molecules](#molecules)
- [Templates and sections](#templates-and-sections)
- [Design system standard](#design-system-standard)
- [Adoption](#adoption)

<!-- tocstop -->

## Molecules

The molecules listed in [components.md](/docs/components.md) are implemented. Interaction and
accessibility verification and review against the products that will use them are still in progress.

## Templates and sections

From a full review of Blog W, Lúmina W OS front and the Wavival OS plan (2026-12-09), plus the
earlier inventory of wavival.dev and Lúmina W page. Every phase is built: app screens, data,
workflow and charts, publishing and marketing sites
([components](/docs/components.md#data-and-workflow)). Pending: review against each product as
it adopts them.

Stays in each product: Blog W `CoverArt` (its generative covers), the OS 3D office and the OS
attention inbox, which compose w-ui pieces around product data.

## Design system standard

Adoption of sections 4 to 12 of the
[React Design System Standard](https://github.com/lumina-w/engineering-standards/blob/main/docs/engineering-standard/react-design-system-standard.md)
(amendment of 2026-12-13), foundations first, then one atomic layer at a time.

Done:

- The token source in the DTCG format with its tiers, generated `tokens.css`,
  `typography.css`, `theme.css` and token types, and the token checks
  ([tokens.md](/docs/tokens.md#source-format-and-tiers)).
- The Foundations pages in Storybook (`src/foundations/*.mdx`: Colors, Typography, Spacing,
  Shape, Elevation, Motion, Iconography, Brand), rendered from the token source and checked
  with axe.

- A status on every component (`experimental`), as a Storybook tag
  ([components.md](/docs/components.md#status)).

Pending, in order:

- Primitive tokens still read by components (`knownPrimitiveUses` in `tests/tokens.test.ts`):
  the spacing scale (`--w-space-*`, 532 uses) needs a semantic spacing tier, which is a design
  decision for the owner; the radius scale (29), font families (8) and font weights (13) are
  replaced with roles as each layer is migrated.
- Control borders do not reach 3:1 (WCAG 1.4.11): `border-strong` is 1.48:1 on `bg-surface`
  and 1.35:1 on `bg-input` in light, 2.18:1 and 2.51:1 in dark. Fixing it changes the look of
  every input, checkbox and select, so the owner approves the new values.
- `forced-colors: active`: only the focus outline is covered; each component whose state
  relies on a background or a shadow gets a border or outline in system colours.
- Component API conventions (section 5) per layer: `variant` and `size` names, controlled and
  uncontrolled state, `ref` and native attributes, `asChild` through `@radix-ui/react-slot`,
  Radix primitives under every widget with focus management.
- A Docs page (MDX) for each component (section 6), and each component moved to `beta` and
  then `stable` as it meets the criteria (section 7). The products already use components
  that are `experimental` by those criteria, which the standard allows only with the owner's
  approval.
- `test:stories` (`@storybook/addon-vitest`) and `test:visual` (Playwright screenshots inside
  the `dev` image) in CI (section 8).
- Deprecation rules in lint and docs (section 9).
- The Dockerfile with the `deps`, `dev`, `build` and `runtime` stages and Storybook in Compose
  (section 12).

No Figma library exists, so section 10 does not apply yet; the token source is ready to be
exported as Figma variables.

## Adoption

- Public npm registry. `3.9.1`, the first release from CI with npm trusted publishing
  (OIDC), went out on 2026-12-08. Pending:
  - Repository visibility: if this repository goes private, the README and `repository`
    links break on npmjs.com, npm stops generating provenance, and Actions on private
    repositories is blocked by billing, so `release.yml` would stop releasing.
- Switch every consumer from GitHub Packages (`@lumina-w:registry=https://npm.pkg.github.com`
  and its token) to the public npm registry: wavival.dev, Lúmina W page, Blog W, Lúmina W
  OS front.
- Move each product onto w-ui, replacing its local components, in this order: wavival.dev,
  Lúmina W page, Blog W, Lúmina W OS front.
- Blog W does not depend on w-ui yet: about 30 local components repeat w-ui ones (navbar,
  footer, cards, rows, pagination, dialogs, select, toast, search, upload, icons, auth forms).
- Lúmina W OS front: remove the local `.mfa-code-form__row` style, the fixed `28rem` and `36rem`
  heights and the chat bubble drawn from raw tokens; merge the `Moves` copy in Finance.
- Replace each product loader with `PageLoader` (see the table in components.md).
- Publish the Storybook at `ui.luminaw.co`. `rules/repo-metadata.json` in
  engineering-standards already names it as this repository's website and repo-sync lists it
  as missing in its drift issue. Pending: a Vercel project serving `storybook-static`, and the
  DNS record in Cloudflare (the owner).
- Lúmina W OS Django templates (`os_ui/templates`): mirror the atoms and molecules with the
  w-ui classes and `styles.css`, so server pages and the React front look the same.
