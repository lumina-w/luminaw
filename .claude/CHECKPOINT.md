# Checkpoint

## Current state
- Branch `feature/app-improvements`, worked on without a PR at the owner's request. A PR into `dev` needs the owner's explicit answer, because it merges by itself once green.
- Component library (`ui/`): the Guides, the Foundations pages and every atom, molecule, organism and template follow the component docs standard: Tailwind utilities, a Docs page, stories per state, its own test file, `ref` and native attributes.
- `legacyPages` in `ui/tests/docs-rules.ts` is empty. Plan and status: `ui/docs/roadmap.md`.

## What the last change did
- The app (`web/`) uses the library templates: `AppShell`, `ModulePage` (help links), `DashboardPage` and `AuthPanel` (through `AuthLayout`, so the title of each sign-in screen is now in view and its breadcrumb is gone).
- The app's forms use utilities instead of `w-form-layout`, and that class left the library.
- The app uses the library's `ResponsiveTabs` (product detail and technical profile) and its own copy is gone; the select now follows the width of the page, and the narrow-screen test changed with it.
- The groups of figures of the app use `StatGrid` and its titled cards `SectionCard`.
- The office and WhatsApp chats use `Conversation` (which now follows the last message), the history of tasks and incidents `Timeline`, and the sprint board `StageBoard`, read only.
- Onboarding steps use `ProcessGuide` (its `title` is optional now) and product activity `LineChart` (many categories show about six labels).
- Pages that load a list or a report show the wait, the failure and the lack of data through `PageState` (`web/src/components/layout`), which wraps `DataState`. Clients, agent tokens, client contacts and the inbox use `RecordList`, and the profile activity `Timeline`.
- The sales pipeline uses `StageBoard`, the approvals `ApprovalItem` and the two searches `SearchField`; the dialogs and reports that were left show their wait and failure through `PageState` too.
- In the library, `Marquee` has a pause button and there is a deprecation rule: `warnDeprecated` (`ui/src/lib/deprecated.ts`), the `no-deprecated` lint rule and a test of each Docs page. React's retired `FormEvent` and Vite's `rollupOptions` were replaced. The contrast of the Lúmina W mark is settled in the Brand page: its main blue keeps 3:1 and the artwork does not change.
- The last pieces the app built by hand use the library: process guides (`ProcessGuide` with no progress), the message to an agent (`Composer`, which keeps the text if sending fails), retention (`CohortGrid`) and the groups of checkboxes (new `CheckboxGroup`). The profile page keeps its own layout by the owner's choice, and the handbook index is already made of `NavLink`.
- The library has a new `DetailList` for named facts, and `StatGrid` figures take `href`. The app uses both: profile, products, clients, sales, integrations and the dashboard.
- The sign-in screens use the library's `SignInForm`, `PasswordRecovery`, `TwoFactorSetup`, `CodeVerification` and `Invitation`; their tests changed with them.
- In the library, `AuthPanel` takes no `title` when its form brings one, and `PasswordRecovery` asks for another code when the email changes.
- The reference images of the nine templates were retaken.

## Verified
- Library, before this change: types and lint; the nine templates in the browser (66 passed, 2 of them after a retry); 94 reference images; full unit suite, 2102 passed and 1 failed (`FaqSection`, "has a heading per question", cause not looked into).

## Pending
- Nothing of the app change was run, at the owner's request: types, lint, format, tests, build and a look at the screens.
- `FaqSection`: its test passes alone (4 of 4), so the component is not at fault; the cause of its one failure in the full suite is not confirmed. Look at it in the next full run.
- The library after the marquee and deprecation change: the tests of what changed passed, except `tests/foundations.test.ts`, which did not start because a folder was missing from the container. Types, lint and build were not repeated after the last fixes, and `Marquee` needs new reference images.
- The full browser suite of the library (stopped before it started).
- Meta Lead Ads, from an earlier change: configure the app secret, verify token, Page ID, Page access token and form-to-product mapping in HTTPS staging, subscribe the Page to `leadgen` and verify a provider test lead. Its tests were not run.
