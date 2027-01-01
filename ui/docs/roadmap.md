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
  with axe. Since engineering-standards v4.1.0 each keeps the sections of
  `templates/react-design-system/docs/foundation-docs.mdx` (Overview, When to use which,
  Tokens, Modes and preferences, Accessibility, In code, Do and don't) and names its WCAG 2.2
  criteria.
- Font sizes reach CSS in `rem` (WCAG 1.4.4): the token source keeps `px` and the generator
  writes `rem` at a 16px root, so text follows the browser font size, as in TerraCore's library.

- A status on every component (`experimental`), as a Storybook tag
  ([components.md](/docs/components.md#status)).
- Control borders at 3:1 (WCAG 1.4.11): `border-strong` moved to `slate-500` in light and
  `slate-550` in dark, checked with the other contrast pairs.
- `ui/Dockerfile` with the `deps`, `dev`, `build` and `runtime` stages, and Storybook in
  Compose (`docker compose --env-file .env.local --profile ui up ui`).
- A semantic spacing tier: `gap`, `inset` and `offset` roles over the primitive scale, and a
  `size` token for each dimension that read it. No component reads `--w-space-*`.
- `asChild` (`@radix-ui/react-slot`) instead of the `as` prop on `Text`, `Eyebrow`, `Bento`
  and `Card`, with `web` moved to it.
- `test:stories` (`@storybook/addon-vitest`) and `test:visual` (Playwright screenshots of
  every story in light and dark), and the CI job running every gate inside the `dev` image.
- Sizes named `sm`, `md` and `lg` everywhere: `Button` (`compact` is `sm`), `Dialog`
  (`narrow` is `sm`), `Prose` (`compact` is `sm`) and `PageHeader` (`page` is `md`, `hero`
  is `lg`).
- Atoms: every atom takes `ref` and its native attributes, `Tooltip` and `Select` run on
  Radix primitives (with `open`, `defaultOpen` and `onOpenChange`), and every atom state stays
  visible in forced colours.
- Radius, typeface and weight roles (`radius-round`, `radius-compact`, `radius-mark`,
  `typeface-*`, `weight-*`): no component reads a primitive token, and the test allows none.

Pending, in order:

- A test for WCAG 1.4.12 Text Spacing: today it is reviewed per component (Typography page).
- `forced-colors: active` for molecules, organisms and templates: the focus outline and the
  atoms are covered (`test:visual` screenshots every atom story in forced colours); each
  other component whose state relies on a background or a shadow gets a border or outline
  in system colours.
- Component API conventions (section 5), the rest of each layer. An audit on 2026-12-14
  counted 148 exported components:
  - Native element contract (`ref`, native attributes, `className` on one root): done for
    every atom (`tests/native-contract.test.tsx`); done for every
    organism and template (each in its own test file).
  - Radix primitives under the widgets with focus management: `Tooltip` and `Select` are on
    them; `Dialog`, `DropdownMenu`, `DateInput`, `Tabs` and `ModuleSearch` are still
    hand-built.
  - Controlled and uncontrolled state (`value`, `defaultValue`, `onValueChange`; `open`,
    `defaultOpen`, `onOpenChange`) on every component with state; `Dialog` takes `open` and
    `onClose` only.
  - Composed parts instead of props on components with more than three optional regions.
- A story per variant, size and state (stories group them today), and SSR and interaction
  tests per component: the criteria that move a component to `beta`.
- The component docs standard, one component at a time: Tailwind utilities instead of `w-*` classes,
  Lucide icons, a Docs page, one story per state and its own test file.
  - Done: the Guides (Installation, Brand files), the eight Foundations pages, every atom and these
    molecules: `Byline`, `Meta`, `Quote`, `Bento`, `Row`, `FloatingActions`, `ProjectBrief`,
    `Logo`, `Breadcrumbs`, `SectionHeader`, `PageIntro`, `SocialLinks`, `ChipList`, `FilterBar`,
    `Marquee`, `Notice`, `EmptyState`, `SectionCard`, `ApprovalItem`, `ShareActions`, `CodeBlock`,
    `Stepper`, `Field`, `SearchField`, `SegmentedFilter`, `Tabs`, `ResponsiveTabs`, `Disclosure`,
    `Accordion`, `DropdownMenu`, `Pagination`, `Figure`, `Card`, `ProductCard`, `ArticleCard`,
    `ProjectCard`, `ActionBar`, `AvatarUpload`, `FileUpload`, `Composer`, `CookieConsent`,
    `CookiePreferences`, `DataState`, `PageLoader`, `Dialog`, `ConfirmDialog`, `Money`,
    `MoneyInput`, `TagInput`, `Toast`, `ToastRegion`,
    `DateInput`, `TimeInput`, `Stat`, `DetailList`, `CheckboxGroup`.
    Every organism and every template is done too, so the `legacyPages` list of
    `tests/docs-rules.ts` is empty.
  - In progress: the app adopts the rebuilt components. Done: the templates `AppShell`,
    `ModulePage`, `DashboardPage` and `AuthPanel`, `ResponsiveTabs` in place of its own,
    `StatGrid` for its groups of figures, `DetailList` for its named facts, `SectionCard` for its
    titled cards, `Conversation` for its chats, `Timeline` for task and incident history,
    `StageBoard` for the sprint board and the sales pipeline, `ApprovalItem` for the approvals,
    `ProcessGuide` for the steps of an onboarding and the process guides, `CheckboxGroup` for its
    groups of checkboxes, `Composer` for the message to an agent, `CohortGrid` for retention,
    `LineChart` for the activity of a product, `DataState` for the wait, failure and lack of data
    of its pages, `RecordList` for its lists with buttons, the sign-in forms (`SignInForm`,
    `PasswordRecovery`, `TwoFactorSetup`, `CodeVerification`, `Invitation`), and its forms no
    longer use `w-form-layout`.
- A Docs page (MDX) for each component (section 6), and each component moved to `beta` and
  then `stable` as it meets the criteria (section 7). The owner approved on 2026-12-14 that
  the products keep using the components while they are `experimental`.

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
