# Changelog

All notable changes to `@lumina-w/w-ui` are documented here, in
[Keep a Changelog](https://keepachangelog.com/en/1.1.0/) shape. Versions follow
[Semantic Versioning](https://semver.org/). Each release adds its
`## [X.Y.Z] - YYYY-MM-DD` section; the notes of v3.9.0 and earlier are on the
[GitHub releases](https://github.com/lumina-w/w-ui/releases) page.

## [Unreleased]

### Changed

- New `CheckboxGroup` molecule: several answers to one question, with its hint or its error.
- `Composer` keeps the text when `onSend` returns a promise that fails or resolves to `false`.
- `ProcessGuide` takes no `progressLabel` when its steps are only read.
- `Marquee` has a button that stops its words, named by `pauseLabel` and `playLabel`.
- Deprecation rule: `warnDeprecated`, the `no-deprecated` lint rule and a test of each Docs page.
- `ProcessGuide` takes no `title` when the card around it names the process.
- Charts with more than twelve categories show about six labels; their data table keeps them all.
- `Conversation` opens on its last message and goes to each new one.
- New `DetailList` molecule: the facts of one record, each with its name, in columns or in a row.
- A `StatGrid` item takes `href`: its label becomes the link and the whole box opens it.
- `AuthPanel` takes no `title` when its form brings its own heading, as `Invitation` does.
- `PasswordRecovery` asks for another code when the person changes the email after one was sent.
- **Breaking.** `Button` follows the shared component standard: variants `primary`, `secondary`,
  `ghost`, `danger` and `dangerGhost` (replacing `tone` and `tertiary`), `md` (44 px) as the
  default size, `sm` 40 px with a 44 px hit area, a Lucide component in `icon`, `asChild`
  instead of `href`, and `loadingReason` instead of `loadingLabel`. Its styles are Tailwind
  utilities, so a consumer must scan the library's `dist` with `@source`.
- **Breaking.** `ActionBar` and `Navbar` calls to action and `ConfirmDialog` take Lucide icons, and
  `loadingReason` replaces their `loadingLabel`.
- **Breaking.** `IconButton` follows the shared component standard: `aria-label` replaces `label`,
  `variant` is `ghost` (the default), `secondary`, `danger` or `field`, `shape` is `square` or
  `circle`, `pressedIcon` cross-fades with the icon, `asChild` with a link replaces `href`, and
  `loading` takes `loadingReason`. It is always 44 px, so `size` is gone, and so is `pressedLabel`:
  a toggle keeps one name. A pressed button is tinted instead of filled.
- **Breaking.** `Avatar` follows the shared component standard: it is decorative (`aria-hidden`), so
  `alt` is gone and the name goes in the text next to it or in the control. `name` is required with a
  photo too, and its initials show when the photo cannot load.
- `FilterChip` leads with a check mark while it is on, so its state does not rest on colour alone.
- `ChoiceChip` leads with a check mark while it is chosen. A disabled one sets `aria-disabled`
  instead of the native attribute, so it keeps its focus and its place in the form data.
- `Code` breaks a value longer than the line instead of widening the page.
- **Breaking.** `Divider` has no `children` and is not announced; two of them around a text make a
  labelled one. It also takes `orientation="vertical"`.
- **Breaking.** `FloatingButton`: `label` is now `aria-label`, and `icon` also takes a Lucide icon.
- **Breaking.** `Index` is now `IndexNumber`, with `IndexNumberProps` and `IndexNumberTone`.
- `ProgressBar` takes `max` and `valueText`, for a count of steps.
- **Breaking.** The `text` shape of `Skeleton` is now `line`; `width` and `height` also take px.
- `Label` takes `disabled`.
- `ErrorText` shows an icon before the text.
- **Breaking.** `PasswordInput` is now `Input` with `type="password"` and `revealLabel`; `Input` takes `trailing` and `readOnlyReason`.
- **Breaking.** `CheckProps` is now `CheckboxProps`. A disabled `Input`, `Textarea`, `Checkbox`, `Radio`, `Switch`, `Slider` or `Select` sets `aria-disabled` and keeps its focus, so a form still sends its value (`Select` does not).
- `Textarea` takes `readOnlyReason`.
- The nine templates are styled with Tailwind utilities and take `ref` and native attributes.
  `AppShell` also takes `layout` and `mainId`. `DashboardPage`, `ListDetailPage`, `ArticlePage` and
  `ProfilePage` split by their own width (896 px) instead of the width of the window. The table of
  contents of `ArticlePage` is no longer inside a second, unnamed navigation region.
- `DateInput`, `Stat`, `SchemaForm`, `ProcessGuide`, `BarChart`, `Sidebar` and `CodeVerification` are
  styled with Tailwind utilities. Their `w-*` classes are gone, so a selector on one of them stops
  matching.
- `Text` and `Heading` live in one folder each; their props are the ones of the native element.
- **Breaking.** `Pagination` takes `pageCount`, `firstPageReason` and `lastPageReason` in place of `pages`,
  `previousDisabledReason` and `nextDisabledReason`, and needs `status`; it shows nothing for a single page.
- **Breaking.** `Disclosure` and the items of `Accordion` need a `disabledReason` when `disabled`.
- `Field` shows its error in the place of the helper, not under it.
- `ResponsiveTabs` follows the width of its container, not of the window.
- **Breaking.** `AvatarUpload` needs a `busyReason` when `busy`.
- **Breaking.** `FileUpload` takes `helper` in place of `hint`, plus `error`, `loading` and `disabled`.
- **Breaking.** `Composer` takes `loading` and `loadingReason` in place of `pending` and `pendingReason`.
- **Breaking.** `CookieConsent` needs `preferencesLabel` and `onPreferences` together.
- **Breaking.** `PageLoader` needs `label` and loses `tone`; `Toast` and `ToastRegion` need `closeLabel`, and `ToastRegion` needs `label`.
- `Dialog` takes `actions`, `description`, `closeLabel` and `inline`; `ArticleCard`, `ProductCard` and `ProjectCard` take `headingLevel`.
- `Money` follows one rule for decimals, also in `MoneyInput`: none in CLP, COP and JPY.
- **Breaking.** `Timeline` takes a Lucide component in `icon`.
- `LineChart` takes `size`, as `BarChart` does.
- **Breaking.** `FeatureGrid` takes Lucide components in `icon`.
- **Breaking.** `CaseStudy` has no `CaseStudyResult`: each result takes the props of `Stat`.
- `ReadingProgress` takes `value` when the product measures the progress, and `FaqSection` takes `defaultValue`.
- `FilterToolbar` is a group and no longer a toolbar, `NotificationList` takes the icons of the library in `icon`, and `DetailDialog` takes the props of `Dialog`, such as `closeLabel`.
- `Form` no longer says "Enviando" by itself: without `pendingLabel` it keeps the text of its button. It also takes the icon of that button in `submitIcon`.
- **Breaking.** `Navbar` and `NotFound` have no `variant`, which changed nothing.
- The format buttons of `MarkdownEditor` are a group and no longer a toolbar.
- **Breaking.** `SocialLinks` has no `size`.
- **Breaking.** `Spinner` draws the Lucide loader through `Icon` and its sizes are `sm` and `md`;
  `lg` is gone, so the spinner of `DataState` is now 20 px.
- **Breaking.** `Tooltip` follows the shared component standard: `side` (`top`, `right`, `bottom`, `left`)
  replaces `placement`, `describeChild={false}` replaces `kind="label"`, `content` is plain text,
  `className` goes on the inline `span` that now wraps the trigger, and `ref` is gone. The bubble
  scrolls with the page, takes the theme of its trigger and shows over a modal `dialog`.
- **Breaking.** `Link` replaces `TextLink`: `variant` is `inline` or `standalone`, `tone="muted"` replaces
  `variant="list"`, `aria-current` replaces `current`, and `externalLabel`, a text read by screen
  readers, replaces `external`. A link is semibold and draws its underline on hover and focus.
- **Breaking.** A `Footer` link takes `externalLabel` instead of `external`.
- `VisuallyHidden` uses the Tailwind `sr-only` utility.

### Added

- `Meter`: an amount against a target window, under, inside or over it.
- `TimeInput`: a time of day from an hour list and a minute list.
- `DateInput` takes `time`, with `timeLabels`, `timeStep` and `defaultTime`, for a day and its hour.
- `SchemaForm` takes the `radio`, `time` and `datetime` kinds.
- `ProcessGuide` steps take `status` (`pending`, `in_progress`, `done`, `skipped`), `link` and `actions`,
  changed with `onStatusChange` and named by `statusLabels`; `done` still works.
- `BarChart` takes `orientation="horizontal"`.
- `Stat` takes `tone`, and an item of `Sidebar` takes `badgeTone`.
- `CodeVerification` takes `length` and `alphanumeric`, for recovery codes.
- `brandIcons.youtube`, and the `size-meter` and `size-chart-bar` tokens.
- `Icon` draws a Lucide icon passed in `icon`; `brandIcons` carries the brand marks.
- `Composer` takes `pendingReason`, what is running while it sends.
- `Icon` takes `tone`, a colour role shared with `Text`, and `weight="strong"` for a small check mark.

### Removed

- **Breaking.** The classes of the organisms: `w-agenda`, `w-article-header`, `w-auth-actions`,
  `w-auth-code`, `w-auth-form`, `w-auth-grid`, `w-auth-inline`, `w-auth-qr`, `w-auth-scan`,
  `w-auth-secret`, `w-auth-social`, `w-author-card`, `w-case-study`, `w-chart`, `w-check-list`,
  `w-cohort-grid`, `w-comment`, `w-comments`, `w-contact-band`, `w-conversation`, `w-data-table`,
  `w-detail-dialog`, `w-faq-section`, `w-feature-grid`, `w-featured-post`, `w-filter-toolbar`,
  `w-footer`, `w-hero`, `w-invitation`, `w-markdown-editor`, `w-module-search`, `w-navbar`,
  `w-newsletter`, `w-not-found`, `w-notification-list`, `w-page-header`, `w-pricing`,
  `w-process-steps`, `w-product-feature`, `w-project-grid`, `w-prose`, `w-reading-progress`,
  `w-record-list`, `w-related-posts`, `w-reveal`, `w-sparkline`, `w-stage-board`, `w-stat-grid`,
  `w-statement`, `w-timeline` and `w-toc`.
- **Breaking.** The `w-icon-button` classes and the `IconButtonSize` type.
- **Breaking.** The `w-figure`, `w-card`, `w-product-card`, `w-article-card`, `w-project-card`, `w-action-bar`,
  `w-avatar-upload`, `w-file-upload`, `w-composer`, `w-cookie-consent`, `w-data-state`, `w-page-loader`,
  `w-dialog`, `w-money`, `w-tag-input` and `w-toast` classes, and the `PageLoaderTone` type.
- **Breaking.** The `w-search`, `w-tabs`, `w-responsive-tabs`, `w-segmented`, `w-menu`, `w-disclosure`,
  `w-accordion` and `w-pagination` classes.
- **Breaking.** The `w-notice`, `w-empty-state`, `w-section-card`, `w-approval-item`, `w-share-actions`,
  `w-code-block` and `w-stepper` classes.
- **Breaking.** The `w-breadcrumbs`, `w-section-header`, `w-page-intro`, `w-social-links` and
  `w-chip-list` classes, and the `w-marquee__*` parts.
- **Breaking.** The `w-byline`, `w-meta`, `w-quote`, `w-bento`, `w-row`, `w-floating-actions`,
  `w-project-brief` and `w-logo` classes.
- **Breaking.** The `w-app-shell`, `w-page`, `w-dashboard-page`, `w-list-detail-page`,
  `w-article-page`, `w-listing-page`, `w-profile-page`, `w-legal-page`, `w-auth-panel`
  and `w-form-layout` classes.
- **Breaking.** The `w-input`, `w-password-input`, `w-textarea`, `w-check`, `w-switch`, `w-slider` and `w-select` classes.
- **Breaking.** The `w-label`, `w-helper-text` and `w-error-text` classes, and the `FieldTextProps` type.
- **Breaking.** The `w-language-toggle` class.
- **Breaking.** The `w-nav-link` classes.
- **Breaking.** The `w-tag` classes.
- **Breaking.** The `w-skeleton` classes.
- **Breaking.** The `w-progress` classes.
- **Breaking.** The `w-price` classes.
- **Breaking.** The `w-marker` and `w-list` classes.
- **Breaking.** The `w-index` classes.
- **Breaking.** The `w-numeral` class.
- **Breaking.** The `w-floating-button` classes.
- **Breaking.** The `w-eyebrow` classes.
- **Breaking.** The `w-divider` classes.
- **Breaking.** The `w-kbd` class.
- **Breaking.** The `w-code` class.
- **Breaking.** The `w-choice-chip` classes.
- **Breaking.** The `w-chip` classes.
- **Breaking.** The `w-chip--filter` class.
- **Breaking.** The `w-status` and `w-status-dot` classes.
- **Breaking.** The `w-badge` classes.
- **Breaking.** The `w-status-badge` classes.
- **Breaking.** The `w-avatar` classes.
- **Breaking.** The `w-text-link` classes.
- **Breaking.** The `w-tooltip__bubble` class and the `TooltipPlacement` type.
- **Breaking.** `buttonClassName`, `ButtonTone` and the `w-button` and `w-dialog-trigger` classes.
- **Breaking.** The `w-spinner` classes.

### Fixed

- The button of `Newsletter` lines up with its field again.
