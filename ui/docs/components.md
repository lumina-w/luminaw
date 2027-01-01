# Components

When to use each atom and molecule. Storybook (`pnpm run storybook`) shows every component on a
light and a dark surface side by side, with the same guidance.

## Contents

<!-- toc -->

- [Status](#status)
- [Rules for every component](#rules-for-every-component)
- [API conventions](#api-conventions)
- [Buttons](#buttons)
  - [Tone](#tone)
- [Icon button](#icon-button)
- [Floating button](#floating-button)
- [Spinner](#spinner)
- [Text and Heading](#text-and-heading)
- [Link](#link)
- [Eyebrow and IndexNumber](#eyebrow-and-indexnumber)
- [Chips, badges and status](#chips-badges-and-status)
- [Divider](#divider)
- [Form controls](#form-controls)
- [Avatar](#avatar)
- [Utilities](#utilities)
- [Links and toggles](#links-and-toggles)
- [Tags and choice chips](#tags-and-choice-chips)
- [Markers, lists and code](#markers-lists-and-code)
- [Price and numeral](#price-and-numeral)
- [Switch and slider](#switch-and-slider)
- [Tooltip](#tooltip)
- [Skeleton](#skeleton)
- [Logo](#logo)
- [Checkbox group](#checkbox-group)
- [Detail list](#detail-list)
- [Meta](#meta)
- [Quote](#quote)
- [Figure](#figure)
- [Code block](#code-block)
- [Notice](#notice)
- [Stat](#stat)
- [Stepper](#stepper)
- [Breadcrumbs](#breadcrumbs)
- [Tabs](#tabs)
- [Page loader](#page-loader)
- [Field](#field)
- [Dropdown menu](#dropdown-menu)
- [Segmented filter](#segmented-filter)
- [Toast](#toast)
- [Date input](#date-input)
- [Search field](#search-field)
- [Disclosure and accordion](#disclosure-and-accordion)
- [Section header and page intro](#section-header-and-page-intro)
- [Social links](#social-links)
- [Chip list and filter bar](#chip-list-and-filter-bar)
- [Card, row and empty state](#card-row-and-empty-state)
- [Byline](#byline)
- [Dialog and pagination](#dialog-and-pagination)
- [Floating actions and upload](#floating-actions-and-upload)
- [Project brief and bento](#project-brief-and-bento)
- [Marquee](#marquee)
- [Cookie consent](#cookie-consent)
- [Responsive tabs and data state](#responsive-tabs-and-data-state)
- [Action bar, money and tag input](#action-bar-money-and-tag-input)
- [Composer and approval item](#composer-and-approval-item)
- [Share actions](#share-actions)
- [Navbar](#navbar)
- [Module search](#module-search)
- [Authentication](#authentication)
- [Data and workflow](#data-and-workflow)
- [Publishing](#publishing)
- [Marketing sites](#marketing-sites)
- [Templates](#templates)

<!-- tocstop -->

## Status

Every component carries one status, as a Storybook tag on its stories (`tags: ['beta']`), so
the sidebar can filter by it. `tests/status.test.ts` fails when a component has none.

| Status         | Meaning                                                                  | It needs                                                                                                                                               |
| -------------- | ------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `experimental` | Being built; its API changes without notice                              | Tokens only, the component API conventions, a story                                                                                                    |
| `beta`         | Safe in production; its API may change in a minor, with a changelog note | The above, plus a story per variant, size and state, unit, SSR and interaction tests, and axe passing in light and dark                                |
| `stable`       | Its API changes only in a major                                          | The above, plus a complete Docs page, visual baselines, a recorded manual keyboard and screen reader review, forced colours and reduced motion checked |
| `deprecated`   | Removed in the next major                                                | Its replacement named on its Docs page                                                                                                                 |

Every component starts as `experimental`: each one moves to `beta` when its layer is migrated
([roadmap](/docs/roadmap.md#design-system-standard)). A component moves up only when it meets
every criterion of the next status.

To deprecate a component, or one of its props, in a minor release:

- Add `@deprecated` to its JSDoc with the replacement and the major version that removes it, so
  editors and `@typescript-eslint/no-deprecated` flag it.
- Call `warnDeprecated` (`src/lib/deprecated.ts`) from the component; it warns once, in development.
- For a whole component, tag its stories `deprecated`, set the status of its page to
  `deprecated`, and add the lines `**Replaced by:**` (a link) and `**Removed in:**` (the version).
- Write it under `### Deprecated` in the changelog, and remove it only in that major version.

`tests/component-docs.test.ts` fails when one of the first three is missing.

## Rules for every component

- In consuming products, compose with existing w-ui components; do not create product-specific
  components with custom styles. If a pattern is missing, add it as a reusable w-ui component
  using shared tokens and styles.
- Components read semantic tokens only, so they follow the theme (`.dark`, `data-theme`) and
  the surface they sit on. Wrap a block that keeps one mode inside a page of the other (dark
  nav, footer or CTA band on a light page) in `data-surface="dark"` or `data-surface="light"`.
- Labels that describe a state name the state ("Sending", "Saved", "Live"), not the action.
- Important or selected elements use the brand blue (action color): selected filters, checked
  boxes, pressed toggles.
- Selects, checkboxes and radios are always styled by w-ui, never left to the browser, and
  anything that opens or closes (select lists, menus) fades and slides in and out.

## API conventions

Every component follows the same API (design system standard, section 5), so a component
nobody has used yet is predictable. The roadmap lists the components still to align.

- `variant` is the visual emphasis and `size` the scale. Boolean props are plain adjectives
  (`disabled`, `loading`), events are `on<Event>`.
- A component with state works controlled and uncontrolled: `value`, `defaultValue` and
  `onValueChange` (the native `onChange` on a form field); `open`, `defaultOpen` and
  `onOpenChange` on anything that opens.
- A component takes `ref`, spreads the other native attributes on its one root element and
  merges `className`. A form control (`Input`, `Checkbox`, `Switch`, `Slider` and the rest)
  renders a wrapper around its native control: `ref` and the native attributes reach the
  control, which is what a form library binds to, and `className` styles the wrapper.
- A widget with focus management is built on its Radix UI primitive: `Tooltip` on the Radix
  tooltip and `Select` on the Radix select. Their lists and bubbles open in a portal, so no
  scrolling container clips them.
- `asChild` is the only way to change the element a component renders: the component puts
  its classes and props on its only child. There is no `as` prop.

  ```tsx
  <Text asChild variant="label-md">
    <span>Draft</span>
  </Text>
  <Card asChild>
    <section aria-labelledby="plan">...</section>
  </Card>
  ```

## Buttons

The page of the component (`src/components/atoms/button/button.mdx`, Atoms/Button in Storybook) is
the reference: variants, sizes, states, props and accessibility. This section keeps the rules
that span several components.

`primary`, `secondary` and `danger` always lead with a Lucide icon (`icon={Save}`); `ghost` and
`dangerGhost` never carry one. The types enforce both.

Every button label starts with the verb of its action, in one form per language, with no
variations: the infinitive in Spanish ("Guardar", "Agregar", "Restablecer", "Pedir ayuda") and
the imperative in English ("Save", "Add", "Reset", "Ask for help"). Never a conjugated or
pronominal form ("Guarda", "Restablécela"), a question or a noun alone. Loading and state labels
keep naming the state on display ("Guardando", "Saved").

A destructive action is always confirmed: the trigger is `dangerGhost` and opens a
`ConfirmDialog` with `tone="danger"`, whose confirm button is `danger` and which names what will
be lost.

Order: buttons side by side always sit by variant from right to left: `primary` on the right,
then `secondary` and `ghost` on the left. Write them in that visual order, lowest
first, so the source follows the screen. In a form every button sits on the right in that
order, and when the row wraps the `primary` keeps the top line (`flex-wrap: wrap-reverse`).
Stacked in a column, the `primary` goes on top: groups that stack on phones (`Hero`,
`ContactBand`) reverse the column for it. Components that build
their own buttons (`ActionBar`, `ApprovalItem`, `Dialog`, `CookieConsent`) already place them.

A link that must look like an action uses `asChild` with the anchor or the router link as its
only child; an external one carries `target="_blank"` and `rel="noopener noreferrer"`.

## Icon button

Actions with a universal icon and no room for text: close, menu, share, social profiles. Always
44px. `aria-label` is required and becomes the accessible name. The full reference is its Docs
page in Storybook.

- Variants: `ghost` in toolbars, `secondary` on its own, `danger` to delete, `field` inside a field.
- Toggle: `pressed` sets `aria-pressed` and `pressedIcon` swaps the glyph; the name never changes.
- Counter: `count` shows a number after the icon (likes, comments) and is read after the name.
- Link: `asChild` with a link, whose text becomes the name.

## Floating button

One persistent link to a destination or back to the top of the page, fixed bottom right by its
parent stack. `primary` uses the action color; `secondary` is used for back to top. Set `target`
for every use to choose where the destination opens. The page controls when the back-to-top
shortcut appears after scrolling.

## Spinner

A wait of unknown length inside a control or a region. Buttons show it on their own; a
standalone spinner takes `label` to announce the status. It has two sizes: `sm` inside a control and
`md` alone in a region.

## Text and Heading

`Text` renders any style of the type scale (`variant`) in any tone (`tone`) on any element.
`Heading` takes the document `level` and a `variant` for the look, so the outline and the
visual scale stay independent.

| Tone                                   | Use it for                                                  |
| -------------------------------------- | ----------------------------------------------------------- |
| `primary`                              | Default copy and headings                                   |
| `secondary`                            | Supporting copy, metadata, captions                         |
| `link`                                 | Blue for interactive text and highlighted words             |
| `accent`                               | Blue for emphasis that is not interactive: indexes, figures |
| `success`, `warning`, `danger`, `info` | State messages                                              |
| `inverse`                              | Only on `bg-inverse`                                        |
| `on-action`                            | Only on the action color                                    |

Plain HTML (Astro, Django) uses the same classes: `w-text--<style>` and `w-tone--<tone>`.

## Link

Links to another page or place. `variant="inline"` (default) sits in running text and
`standalone` on its own line with a 44px hit area; `tone="muted"` is for secondary links, such as
the footer and the breadcrumbs. `externalLabel` opens another site in a new tab, shows the external
icon after the text and says it to screen readers. `asChild` renders a router's link. An action is a
`Button`, never a link. The full reference is its Docs page in Storybook.

## Eyebrow and IndexNumber

- `Eyebrow`: short label above a section title. `link` tone (blue, wavival.dev) or `muted`;
  `rule` adds the short line of Lúmina W and Blog W.
- `IndexNumber`: two-digit position in a numbered list or process (`01`). Tones `accent` and `muted`.

## Chips, badges and status

| Atom          | Use it for                                                                    |
| ------------- | ----------------------------------------------------------------------------- |
| `Chip`        | Tags, tools and technologies. Not interactive. Optional `count`               |
| `FilterChip`  | Filters that switch on and off (`selected`, exposed as aria-pressed)          |
| `Badge`       | A property of an item: new, featured, category (`solid`, `outline`, `subtle`) |
| `StatusBadge` | The state of a record or product: live, coming soon, published, rejected      |
| `StatusDot`   | Compact state next to a name, in lists and menus                              |

`Chip` renders its default static style unless another component is used; it accepts native
`<span>` attributes. Use `FilterChip` for interactive filters.

Status tones: `success`, `info`, `warning`, `danger`, `neutral`. `StatusBadge` and `StatusDot`
default to `success`; set `neutral` explicitly for a neutral state.
Both badges accept native `<span>` attributes, including `aria-*` and `data-*`. The status dot
is decorative; communicate the state in the visible text, not by color alone.

## Divider

`default` between rows, `strong` to open a section (wavival.dev's ink rule), horizontal or
vertical. It has no text: a word between two lines ("Or") is a text between two dividers.

## Form controls

Label above, control, then helper or error text below. Connect them with `htmlFor`/`id` and
`aria-describedby`.

A password is an `Input` with `type="password"` and `revealLabel`, which adds a button that shows
and hides it: one name, pressed while the password shows. `trailing` puts a unit or a small control
at the end of the field.

| Atom                      | Use it for                                                                        |
| ------------------------- | --------------------------------------------------------------------------------- |
| `Label`                   | Every control. `required` adds the asterisk; `optionalText` marks optional fields |
| `Input`                   | Single-line text (48px desktop, 52px mobile; 12rem minimum width)                 |
| `Textarea`                | Long answers (same minimum as Input; grows with content)                          |
| `Select`                  | One choice among more than five options (same minimum as Input)                   |
| `Checkbox`                | Independent yes or no choices, and consent                                        |
| `Radio`                   | One choice among two to five visible options, inside a `fieldset`                 |
| `HelperText`, `ErrorText` | Guidance below the control; the error is announced (`role="alert"`)               |

States: default, hover, focus (blue border plus focus ring), `invalid` (red border; inputs also
turn red on `:user-invalid`), `readOnly` and `disabled`. A disabled control sets `aria-disabled`, not
the native attribute: it keeps its focus, shows its `disabledReason` in a tooltip and ignores the
person, and a form still sends its value, except the one of `Select`.

Single-line fields keep their text on one line and share a minimum width. `Textarea` wraps and
grows vertically as text is entered. Its empty height is the responsive minimum above; helper
and error messages sit outside the field and do not change its size. Checkbox, radio, switch,
choice chip and slider targets are at least 44px on desktop and 48px on mobile.

`Select` is a styled list on the Radix select (ARIA select-only combobox), not the native
picker: it opens in a portal as wide as the field, flips above it when there is no room below,
rotates its caret, marks the selected option with a check and works with arrows, Home, End,
typing, Enter, Space, Escape and Tab. A disabled option is skipped and shows its
`disabledReason` under its label. `name` submits the value through a hidden input; `open`,
`defaultOpen` and `onOpenChange` control the list. Pass localized `emptyText` for when no option
can be selected. When all options are disabled, the open list shows that text; invalid fields
show `ErrorText` below the control.

Checkboxes and radios draw their own box and circle in the brand blue; the check and the dot scale
in.

`Input`, `Textarea`, `Select` and `Slider` need an accessible name: associate a visible `Label`
using `id` and `htmlFor`, or provide `aria-label` or `aria-labelledby`. A placeholder is not a
label. `Checkbox`, `Radio`, `Switch` and `ChoiceChip` take their visible label in `children`;
group related choices with a fieldset and legend. Set `required` on mandatory controls and
connect guidance or errors with `aria-describedby`. `Select` exposes `required` to assistive
technology, but its value must also be validated on form submission.

Accessible names and content come from props: `IconButton` requires `aria-label`;
`FloatingButton`, `ThemeToggle` and `ProgressBar` require `label`; `LanguageToggle` requires `code`, `language` and `lang`. An
informative `Icon` needs `label`; omit it for a decorative icon. Links need an `href` and meaningful
children, and `Heading` needs the level appropriate to the page. `Spinner` takes a label when it is
responsible for announcing loading; decorative markers and skeletons are hidden from assistive
technology.

These component contracts do not guarantee page-level SEO or accessibility, which also depend on the
content and context in which they are used.

## Avatar

A person: author, commenter, signed-in user. Always round. Sizes `sm` 28px, `md` 40px, `lg`
56px, `xl` 104px. Photo with `src`, otherwise, or when it cannot load, the initials of `name` on
the brand tint. It is decorative: write the name next to it, or name the control it sits in.
Photos load lazily and asynchronously by default, with intrinsic dimensions to prevent layout
shift; set `loading="eager"` for an above-the-fold image that needs priority. The full reference
is its Docs page in Storybook.

`AvatarUpload` is the avatar of a person changing their own photo: a round button on the surface
colour (bordered, so it reads on any photo or initials) with the `upload-simple` icon sits on the avatar's lower edge and opens the file selector. Name the
button with `uploadLabel`; the caller uploads and validates, and sets `busy` meanwhile. Files
that do not match `accept` (MIME types or extensions) never reach `onFiles`: they go to
`onReject`, for a danger toast. The server still checks the content. Use it
with `size="xl"` in profile editors instead of a `FileUpload`.

## Utilities

- `Meter`: an amount against a target window (`low`, `high`) on a scale (`min`, `max`); under, inside
  or over it, always with `valueText` in words.
- `ProgressBar`: reading progress and page loading, 2px brand-blue bar.
- `Kbd`: keyboard shortcuts in hints and search.
- `VisuallyHidden`: text for screen readers only.

## Links and toggles

- `NavLink`: `bar` for site headers (uppercase, an underline grows on hover, a brand blue bar
  marks `current`); `pill` for app navigation (the current page gets a blue tint).
  `external` opens a new tab with the icon first.
  `badge` shows a short state after the label ("Planned"). `disabled` with its
  `disabledReason` keeps the link focusable, drops the destination and explains why in a tooltip.
  `Sidebar` items accept both, so an app can show sections that are not built yet. `badgeTone` gives
  the badge of an item the colours of a status.
- `Sidebar`: an optional ungrouped `home` item sits above the groups. Expanded, each group
  folds in place and only one is open (the first by default); collapsed, the rail shows every
  icon with its name in a tooltip on the right.
- `LanguageToggle`: shows the code of the other version ("EN") and leads to it; the
  accessible name is "English, EN".
- `ThemeToggle`: moon in light, sun in dark, cross-fading; `aria-pressed` while dark. Pass its
  localized accessible name through `label`.

## Tags and choice chips

- `Tag`: linked post topic. Outline blue by default, `ghost` for dense lists; fills brand blue
  on hover and on its own page (`current`). A static label is `Badge`.
- `ChoiceChip`: a form option drawn as a chip (budget, service). Radio by default,
  `type="checkbox"` for several; brand blue when chosen. Group it in a fieldset with a legend.

## Markers, lists and code

- `Marker`: decorative diamond, dot or dash in `accent`, `muted` or a status tone.
- `List`: features and plan contents with a `dash`, `diamond` or `check` marker in brand blue.
- `Code`: inline code in prose.

## Price and numeral

- `Price`: amount always with its currency code; COP without decimals, USD with up to two.
  `formatPrice()` gives the string alone.
- `Numeral`: large faint number behind a section, drawn by CSS and skipped by screen readers.

## Switch and slider

- `Switch`: a setting that applies at once (notifications, autosave). The label names the
  setting; the control reports on or off (`role="switch"`), turns brand blue when on and its
  thumb slides. Inside a form that is sent later, use `Checkbox`.
- `Slider`: a value on a range when the position matters more than the exact number (budget,
  team size, filter by amount). The filled part is brand blue; `formatValue` sets the spoken
  and shown text ("$2.0M"), `valued` prints it after the track. Name it with a `Label` or
  `aria-label`.

## Tooltip

A short hint on hover and keyboard focus, on the Radix tooltip: it fades in and out, stays
while the pointer is on it and closes with Escape. It wraps its trigger in an inline `span` and
describes it through a hidden copy of the text that is always in the document. `side` places the
bubble; `describeChild={false}` leaves the description out, for an icon-only button whose name
already says the same or a control that links the tooltip's `id` itself. Never put links or actions
inside; use a dropdown menu for those. The bubble opens in a portal, inside the modal dialog when the
trigger is in one, flips to the other side when there is no room and keeps 8px from the viewport
edge. The full reference is its Docs page in Storybook.

## Skeleton

Shape of content still loading: `text` (lines, the last one shorter), `block` (cards, images)
and `circle` (avatars). It breathes slowly and stays still with reduced motion. Hidden from
screen readers: the loading region sets `aria-busy`. Use `Spinner` for one action and
`PageLoader` between pages.

# Molecules

A molecule joins atoms into one small unit with a single job. A section that arranges several
molecules (navbar, footer, hero, pricing table) is an organism, not a molecule. Molecules live
in `src/components/molecules/` and in Storybook under Molecules.

## Logo

Mark plus wordmark for headers and footers. Pass the mark URL
(`@luminaw/ui/brands/<brand>/icon-192.png`); `product` adds "Blog" or "OS" after a divider.

## Checkbox group

`CheckboxGroup` asks one question with several answers: a `fieldset` named by its `legend` with a
`Checkbox` per option, in one or two `columns`. `hint` or `error` describes the group.

## Detail list

`DetailList` shows the facts of one record, each with its name over it: `columns` (up to three, by
the width of its container) in a card, `inline` in a row of a list. `label` names it for screen
readers.

## Meta

Date, reading time and author in mono uppercase, separated by diamond markers.

## Quote

`block` inside articles, `pull` to lift a line, `statement` for manifesto lines and
testimonials, each with an optional attribution. `<em>` turns blue.

## Figure

Image with caption; ratios `1/1`, `4/5`, `16/9`, `og` (1200 x 630); `accentBar` for portraits
and featured shots.

## Code block

Snippet with a language or file label, dark in both themes, scrollable with the keyboard. The
copy button puts the code on the clipboard and turns into a check named "Copied" for two
seconds; `copyable={false}` hides it.

## Notice

Inline message in the page flow, with a 4px left bar and a tinted background: `info`
(callouts), `success` (form sent), `warning` (pending), `danger` (errors, announced), `neutral`
(legal notes). The title names a state.

## Stat

Value, label, optional note and trend. Sizes `lg` (landing headline), `md` (result grids),
`sm` (dashboard KPIs). The trend is green when it is good news, red otherwise. `tone` (`success`,
`warning`, `danger`) colours the value against a threshold and wins over the trend; say what it means
in the note.

## Stepper

Position in a flow split into steps (password reset, onboarding): numbered steps in one row
with `IndexNumber`, the current one marked with `aria-current="step"`, over a `ProgressBar` named by
`progressLabel` ("Step 1 of 2"). Steps done and the current one are brand blue, the ones ahead
muted. It only shows where the person is: the flow moves between steps, never the stepper.

## Breadcrumbs

Path from the home page to the current one, above the page title (blog posts, OS settings), in
mono uppercase with slashes. Every step is a link except the last, the current page
(`aria-current="page"`). Translate the landmark name with `label`.

## Tabs

Panels of one view (settings sections, code and preview). The brand blue bar slides under the
selected tab and the panel fades in. Arrows, Home and End move and select, skipping disabled
tabs; Tab goes into the panel. Name the set with `label`. For navigation between pages use
`NavLink`.

## Page loader

Full-screen cover on the first load and between pages. The mark breathes and a blue bar fills
under it, unless `bar={false}`. It shows at once and fades out when `active` turns false; `label`
("Loading page") is announced while it is on.

| Product       | Bar | Replaces                                                             |
| ------------- | --- | -------------------------------------------------------------------- |
| Lúmina W page | Yes | `Loader.astro` and `scripts/loader.ts` (first load)                  |
| Blog W        | Yes | `.loader` in `NavigationTransitions.tsx` (between pages)             |
| Lúmina W OS   | Yes | the centered "Loading" text while the session is checked (`App.tsx`) |
| wavival.dev   | No  | `#navigation-loader` in `Layout.astro` (between pages)               |

Drive `active` the same way everywhere: `internalNavigation(event)` tells whether a click
leaves for another page of the site (it skips modified clicks, new tabs, downloads, other
sites and anchors on the same page), and `pageLoaderTiming` holds the shared timings: show
after 150 ms so fast navigations never flash, keep it at least 400 ms, hide it after 6 s if the
route never changes.

## Field

Label, control, helper and error wired together: ids, `aria-describedby`, invalid and required
state. The control comes from a render function, `{(control) => <Input {...control} />}`, so it
works with Input, Textarea, Select and Slider. Every form field uses it. Give every
text field a `placeholder`, an example of what to type ("name@luminaw.co", "123456"), never the label
again; Field hands it to the control.

## Dropdown menu

Button that opens a short list of actions (ARIA menu button): post actions, the account menu, row
actions in the OS. The trigger follows the button rules (icon first) and rotates its caret; the list
fades and slides in and out. Arrows, Home and End move, Enter runs an item, Escape closes and
returns to the button, Tab closes. Destructive items are red (`danger`) and go last. `align="end"`
opens it against the right edge. For choosing a value, use `Select`. `iconOnly` turns the trigger
into an `IconButton` named by `label` (the navbar account menu).

With `identity` the trigger is the signed-in person (avatar, name, detail and caret) instead.

## Segmented filter

Two to five joined options where exactly one is on: list or grid view, all, open or closed. The
chosen segment fills brand blue. Built on native radios, so arrows move the choice and `name`
submits it. `iconOnly` keeps the label for screen readers. For more options use `Select`; for
several at once use filter chips.

## Toast

Short message about something that just happened: saved, copied, published, failed. The title names
the state. Toasts slide in at the bottom right inside `ToastRegion` (render it once, polite
announcements), pause while hovered or focused and leave after five seconds; `danger` toasts are
announced at once and stay until closed. `useToasts()` keeps the list (`show`, `dismiss`).
`placement="top-end"` moves the stack to the top right. `label` names the region and `closeLabel` its
buttons. While a modal `Dialog` is open, the region
renders inside it, so toasts stay above the backdrop and can be closed.

For messages that belong to the page flow, use `Notice`.

Disabled controls require `disabledReason`, which explains why the action is unavailable.
The reason appears in a tooltip and contributes to the accessible description. Disabled atoms, form
controls included, remain keyboard focusable while blocking activation; `DateInput` and the search
field still use the native attribute, and their tooltip wrapper can receive keyboard focus.

## Date input

`DateInput` is the date field: never `<Input type="date">`, whose picker is the browser's own and
cannot take the brand. The trigger reads like an input with the chosen date (formatted with
`locale`, `dateStyle: 'medium'`) and a `calendar-blank` icon in the icon blue. It opens a calendar
below it that fades and slides: the month title between previous and next buttons, weekday headers
and six weeks. Today has a blue outline, the chosen day is filled blue, days outside `min` and `max`
are dimmed and cannot be chosen. Below 640px the calendar takes the field's width and its days
share it.

Keys: arrows move a day or a week, Page Up and Page Down a month, Home and End to the start and end
of the week, Enter or Space choose, Escape closes and returns focus to the trigger. The value is
`YYYY-MM-DD` (`onValueChange`), `name` submits it through a hidden input, and it takes the `Field`
control props like `Select`. Pass translated `labels` (`open`, `previousMonth`, `nextMonth`) and
`weekStartsOn` (1, Monday, by default).

With `time` and `timeLabels` it also takes the hour, through `TimeInput`, and the value is
`YYYY-MM-DDTHH:MM`. A new day takes `defaultTime`. The value has no time zone: say which one it is in
the helper text. `TimeInput` alone takes a time of day (`HH:MM`) from an hour and a minute list.

```tsx
<Field label="Due date" placeholder="Choose a date">
  {(control) => (
    <DateInput
      {...control}
      locale="es-CO"
      labels={{ open: 'Elegir fecha', previousMonth: 'Mes anterior', nextMonth: 'Mes siguiente' }}
      value={due}
      onValueChange={setDue}
    />
  )}
</Field>
```

## Search field

Search input (`type="search"`) with a leading magnifying glass, optional keyboard shortcut hint
(`Kbd`) while empty, and a clear button (`x`) when there is text. Pressing Escape clears a
non-empty field; Enter runs `onSearch` when provided. Works standalone with `aria-label` or
wired inside `Field`.

## Disclosure and accordion

`Disclosure` toggles a single collapsible panel with `aria-expanded`, `aria-controls` and a
smooth height transition (`caret` or `plus` indicator, optional `meta` and `headingLevel`).
`Accordion` stacks items with hairline dividers, supports single or `multiple` open panels,
and moves focus across triggers with ArrowUp, ArrowDown, Home and End.

## Section header and page intro

`SectionHeader` groups a heading, optional label, index and introduction. Choose its document
heading level independently of its visual variant. `PageIntro` provides a page-level heading,
optional eyebrow and introductory content.

## Social links

`SocialLinks` groups labelled icon links in a named navigation landmark. Supply destinations,
labels and icons for each product; a tooltip repeats each icon's label visually.

## Chip list and filter bar

`ChipList` displays static topics or technologies. `FilterBar` uses independent controlled
filter chips; `selected` and `onChange` keep filtering logic in the consuming product. Give each
item a unique `value` and an accessible text label. Provide `label` to distinguish lists when needed.

## Card, row and empty state

`Card` groups one item on a bordered or flat surface. `padding="spacious"` gives a lone panel, such as a sign-in card, `--w-space-8` padding. Optional `media` accepts visual content,
such as `Figure`, at the card edge by default or within its padding with `mediaPlacement="inset"`.
Compose its content with badges, links, bylines and actions as needed. `Row` displays a label, content and
optional independent actions. `EmptyState` explains an empty result and can include an action.

`ProductCard`, `ArticleCard` and `ProjectCard` provide structured product, editorial and project
compositions. Article bookmarks are controlled by the caller; product and project content and
links are supplied by the caller. Article layouts include grid and horizontal, and project cards
can be featured or wide. Article cards also support the tall layout.

## Byline

`Byline` combines an author's avatar and name with optional metadata and a linked name.

## Dialog and pagination

`Dialog` uses a native modal dialog and leaves its open state to the caller. `size="sm"` makes it at least `--w-layout-panel-narrow` wide, wider when its content needs it, with `--w-space-8` padding, for single-column forms such as a sign-in, a code or a new password. A dialog never scrolls sideways: long words and button labels wrap, and anything wider is clipped. Escape and a click
on the backdrop call `onClose` (a press that starts inside the dialog, such as a text selection,
never closes it). Opening and closing fade, backdrop included, so closing one dialog while
opening another in the same render cross-fades between them. Its buttons go in `actions`, the line
under the title in `description`, and `closeLabel` adds a close button. `ConfirmDialog` adds confirmation
and cancellation actions and closes the same way.

- `tone="danger"` is for destructive confirmations: the confirm button becomes a red primary
  with the `Trash2` icon (override it with `confirmIcon`, for example for a revoke). The title asks
  the question with the record's name ("Delete Acme?") and the body says what is lost and that it
  cannot be undone. The confirm label repeats the verb ("Delete"), never "OK" or "Yes".
- `loading` with `loadingReason` ("Deleting") shows a spinner on the confirm button and blocks a
  second click while the caller's request runs; the caller closes the dialog when it succeeds and
  shows the error inside `children` (a danger `Notice`) when it fails. `Pagination` is controlled by the caller and
  requires localized labels for navigation, page numbers and the disabled navigation tooltips.
  Previous and next remain visible even at the first or last page. Below 640px the page numbers
  take their own row, centred, above previous and next.

## Floating actions and upload

`FloatingActions` positions a group of shortcuts. The product supplies their behavior.
`FileUpload` opens the file selector with a ghost button and passes selected files to the caller,
which handles validation and upload and passes back `error` or `loading`.

## Project brief and bento

`ProjectBrief` shows labelled project details as a description list, and `Bento` arranges content
in a responsive grid.

## Marquee

`Marquee` repeats a list of text continuously, with a button that stops it (`pauseLabel` and
`playLabel` name it in the language of the page), and stands still when reduced
motion is requested. Keep it decorative: never put information or links in it.

## Cookie consent

`CookieConsent` presents accept, reject and optional preferences actions. Provide both
`preferencesLabel` and `onPreferences` to show the preferences action. `CookiePreferences`
reopens the product's settings elsewhere. The consuming product owns consent storage and tracking.

Everything still pending is in [roadmap.md](/docs/roadmap.md).

## Responsive tabs and data state

- `ResponsiveTabs`: the same `items` as `Tabs`; from `md` (768px) the tab list shows, below it a
  `Select` with the same options takes its place. Use it for module tabs bound to the URL.
- `DataState`: switches between `loading` (a `Spinner` with `loadingLabel`, or the `loading`
  node), `error` (a danger `Notice`), `empty` (an `EmptyState`) and `ready` (its children). Every
  screen that fetches uses it instead of its own conditionals.

## Action bar, money and tag input

- `ActionBar`: the moves of a record. The first action is primary, the next ones secondary;
  past `visible` (3) they go into a `DropdownMenu` named `moreLabel`. The primary sits on the
  right and the menu on the left. Each action carries its
  icon, `tone`, `loading` and `disabledReason`.
- `Money` and `formatMoney`: an amount in its currency (COP, CLP and JPY without decimals), with
  an optional `equivalent` in another currency and signed tones for income and expense.
  `convertMoney` applies a rate.
- `MoneyInput`: types an amount in the locale format, formats on blur, offers a currency
  `Select` or a fixed code, and shows the `conversion` with its rate ("COP 4.120 per USD").
- `TagInput`: Enter or comma adds a tag, Backspace removes the last, duplicates are ignored;
  `max` with `limitText` locks the field at the limit; `suggestions` fill a datalist.

## Composer and approval item

- `Composer`: a message field with a send icon button. Enter sends, Shift+Enter starts a new
  line; `emptyReason` explains why sending waits, `loading` with `loadingReason` blocks it. When
  `onSend` returns a promise, the text stays until it resolves, and stays if it fails.
- `ApprovalItem`: a pending request in a `Card` with approve (`check`) and reject (secondary
  danger `x`) buttons, `deciding` while the answer travels and the decided `status` afterwards.

## Share actions

`ShareActions` puts icon buttons for `x`, `linkedin`, `facebook`, `whatsapp` and `email` (each
with its accessible name), a copy-link button that names the copied state, and the system share
sheet where the browser offers one (`nativeLabel`). `shareHref` builds the address alone.

# Organisms

Every organism follows the component standard: Tailwind utilities, Lucide icons in `icon`, `ref`,
`className` and the native attributes on its root, a Docs page with one story per state and its own
test file. They follow the width of their container, not of the window. The Docs page of each one
holds its anatomy, variants, states and accessibility; this section keeps how they work together.

## Navbar

`Navbar` combines a supplied `Logo`, `NavLink` navigation links and a primary `Button` CTA.
Supply translated labels and links; the consumer owns routes. Navigation collapses when the component
is narrower than 900px, placing the CTA inside the mobile menu. Link groups use `DropdownMenu`
on desktop and mobile. The mobile menu fades and slides; Escape closes it and returns focus to
its trigger. Semantic tokens follow the active light or dark surface.

Navigation in the navbar is text only: links, link groups and account menu items never show
icons, so `NavbarLink`, `NavbarGroup` and the account items take none (an icon passed from
JavaScript is dropped). Controls are icon buttons: menu toggle, theme toggle, search and account.

Signed-in apps (OS, dashboards) pass `account` instead of `cta`: an icon button (`User`) named with
the account label (the person's name) opens a `DropdownMenu` aligned to the end, with the account
actions. Use it for the profile link and sign out, in that order, with sign out last and `danger`.
Do not open a dialog from the CTA to fake a menu. When both are given, `account` wins; in the mobile
menu, choosing an item also closes the menu. `search` takes a `ModuleSearch`, shown on desktop and
next to the menu toggle on mobile.

On desktop the controls read, left to right, search, `status` (the sync indicator), language and
theme, with one equal gap between them. Pass `account.identity` (`name`, `detail` such as the role,
optional photo `src`) to show the person instead of the icon button: a small `Avatar`, the name and
the detail under it, and a caret that turns when the menu opens.

```tsx
<Navbar
  {...props}
  account={{
    label: user.name,
    items: [
      { label: t.profile, href: '/profile' },
      { label: t.signOut, danger: true, onSelect: logout },
    ],
  }}
  search={<ModuleSearch {...searchProps} />}
/>
```

## Module search

`ModuleSearch` is the app-wide search of signed-in apps: a search icon button, and Ctrl+K (⌘K on
Apple devices), open a modal, horizontally centred, that filters the product's modules, sections and
actions as the user types. With an empty query it lists the `primary` items (all items when none is
primary). Matching ignores accents and case and also reads `category` and `keywords` (synonyms, old
names, the other language). Arrows move, Enter opens the highlighted result, Escape clears the query
and then closes.

Items with `href` render as links, so the product's router intercepts the click; items with
`onSelect` run an action. The category shows as a subtle badge. Pass translated labels; the product
builds the item list from what the user may open. Use one per page: the shortcut is global, so turn
it off (`shortcut={false}`) on any extra instance.

```tsx
<ModuleSearch
  label={t.search}
  placeholder={t.searchPlaceholder}
  resultsLabel={t.results}
  emptyTitle={(query) => t.noMatch(query)}
  items={[
    {
      id: 'products',
      label: t.products,
      category: t.module,
      icon: Package,
      href: '/products',
      primary: true,
    },
    { id: 'profile', label: t.profile, category: t.account, icon: User, onSelect: openProfile },
  ]}
/>
```

## Authentication

Organisms for every signed-out screen. They hold the form state and validation only: the product
calls its auth service in the callbacks, passes `pending` and the step it is on, reports every
outcome in a toast outside the form, and supplies every label (the library has no copy of its
own). Each one goes inside the `AuthPanel` template (`src/components/templates`), the centred card with the page heading (`level 1`), an
optional description, header and footer; the header carries the base `Logo` molecule of the
product's brand; `width="compact"` is the standard width for
forms with two columns and for the code screens (`CodeVerification`, `TwoFactorSetup`), so every
screen of the flow but sign-in shares one width.

| Organism           | Screen                                                                    | Calls back with                        |
| ------------------ | ------------------------------------------------------------------------- | -------------------------------------- |
| `SignInForm`       | Email and password, one column                                            | `{ email, password }`                  |
| `SignUpForm`       | Name, email, password twice, consent                                      | `{ name, email, password }`            |
| `CodeVerification` | Code: authenticator, email or, with `length` and `alphanumeric`, recovery | The code; `onResend` after a countdown |
| `TwoFactorSetup`   | QR code, copyable key and the first code                                  | The code                               |
| `PasswordRecovery` | Two steps: verify, then a new password                                    | `onSendCode`, `onVerify`, `onReset`    |
| `SocialSignIn`     | Google, GitHub or LinkedIn logo and name, logo only on phones             | `onProvider` with the provider         |

Layout:

- Fields sit in two columns when the form is at least 448px wide and in one below it
  (`SignUpForm`, `PasswordRecovery`); `SignInForm` keeps one column.
- A code input and its submit button share a row, two columns, one in a narrow form.
- Every other button sits on the right, by variant from right to left: primary, secondary,
  ghost; when the row wraps, the primary keeps the top line. A form never shows two buttons
  of the same tier side by side; a further action takes `ghost` (resend in the recovery).
- `SignInForm` and `SignUpForm` take optional identity providers (`providers`, `socialLabels`,
  `onProvider`): any of Google, GitHub and LinkedIn above the form, one equal column each at
  every width, with the logo and the brand name, only the logo below the small breakpoint; the
  accessible name is the full label ("Continue with Google"). Then an "or" divider. They are disabled while the form is
  pending. The product starts the provider's OAuth flow in `onProvider`.
- The instruction, QR code and key of `TwoFactorSetup` are centred; the QR image always sits on a
  light surface, so scanners read it in the dark theme.

Behaviour:

- The submit button stays disabled until every required field is filled (and the consent is
  ticked, and a code holds six digits); its `disabledReason` is the `fillRequired` label.
- Format errors (email, password length and match) show under their field after a submit.
- Code inputs keep digits only.
- A resend countdown takes an epoch time (`resendAvailableAt`, `codeSentAt`); while it runs the
  resend button is disabled and its label is the remaining time.
- `PasswordRecovery` offers the methods in `methods` (email code, authenticator app). With one, the
  method select is hidden. The email method sends the code first, then opens the code input. Blocks
  open and close with an eased height and opacity transition (`--w-duration-moderate`,
  `--w-easing-standard`), off under reduced motion.

```tsx
<AuthPanel
  header={<Logo brand="lumina-w" src={logoMark} />}
  title={t.signIn}
  description={t.signInHint}
>
  <SignInForm
    labels={t.signInForm}
    pending={pending}
    onSubmit={({ email, password }) => signIn(email, password).catch(() => toast(t.wrongPair))}
    onForgotPassword={() => router.push('/recover')}
  />
</AuthPanel>
```

## Data and workflow

| Organism           | What it shows                                                                                                         | Below `sm` (640px)                           |
| ------------------ | --------------------------------------------------------------------------------------------------------------------- | -------------------------------------------- |
| `FilterToolbar`    | a named group with `search`, `filters`, `view`, `actions`, `summary` and a clear button                               | slots wrap                                   |
| `DataTable`        | typed `columns`, sortable headers (`aria-sort`), selection, row actions, `empty`, `footer`                            | rows stack; each cell keeps its label        |
| `RecordList`       | records with title, link, description, media, badges, meta and actions; `rows` or `cards`                             | one column                                   |
| `DetailDialog`     | a `Dialog` with status, labelled fields, free content and actions                                                     | full width                                   |
| `SchemaForm`       | a `Form` built from field specs: text, email, number, select, checkbox, radio, date, time, date and time, money, tags | one column                                   |
| `StageBoard`       | kanban columns with drag and drop and a move menu per card for keyboard and touch                                     | columns scroll sideways with snap            |
| `Timeline`         | events with time, actor, icon and a tone per marker                                                                   | unchanged                                    |
| `Conversation`     | a `role="log"` of messages, own ones at the end, with typing state and a `Composer`                                   | unchanged                                    |
| `NotificationList` | notifications with unread and urgent marks read to screen readers, opened through `onOpen`                            | unchanged                                    |
| Charts             | `LineChart`, `BarChart` (stacked, negatives, horizontal), `Sparkline`, `CohortGrid`, colours `chart-1` to `5`         | axes keep their labels; a data table is read |

Charts draw in SVG from the `--w-color-chart-*` tokens, which reach 3:1 against the surface in
both themes, and always carry a hidden table with the same figures.

## Publishing

| Organism          | What it shows                                                                                                                                   |
| ----------------- | ----------------------------------------------------------------------------------------------------------------------------------------------- |
| `ArticleHeader`   | category, `h1`, standfirst, `Byline`, `Meta`, actions and cover                                                                                 |
| `FeaturedPost`    | the lead story: a large visual (image or `art`) beside eyebrow, title, standfirst and author; the whole card links                              |
| `TableOfContents` | links to the headings, the one in view marked with `aria-current`, following the scroll unless `activeId` is given                              |
| `ReadingProgress` | a `ProgressBar` fixed to the top that fills as the article (`targetId`) or the page is read                                                     |
| `AuthorCard`      | portrait, name, `headline`, bio, social links and an action                                                                                     |
| `RelatedPosts`    | two or three posts with image, title and facts; renders nothing when empty                                                                      |
| `Comments`        | a `Composer` for a new comment (or `signedOut`), nested threads that indent up to `maxDepth`, a reply field per comment                         |
| `Prose`           | long-form typography from tokens: headings, lists, quotes, code, tables that scroll inside their box, images, rules                             |
| `MarkdownEditor`  | write and preview tabs, a group of format buttons (headings, bold, italic, link, lists, quote, code); `renderPreview` uses the product's parser |
| `Newsletter`      | title, pitch, one email field checked before `onSubmit`, and the success or error outcome; one design that follows its own width                |
| `ContactBand`     | the closing call to action: title, a line, one or two buttons and contact details; `inverse` sets it on the dark surface                        |
| `Invitation`      | who invited, to what and with which role, then the accept form; an expired, used or unknown link shows `unavailable`                            |

`Prose` takes React elements only. A product that renders user markdown sanitizes it before
turning it into elements; w-ui never injects HTML strings.

## Marketing sites

| Organism         | What it shows                                                                                                                                                                           |
| ---------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `Hero`           | the promise as `h1`, a lead, actions and proof; with `media` it splits in two columns from `lg`                                                                                         |
| `FeatureGrid`    | items with icon, title, copy, points, meta and action, in 2, 3 or 4 columns; `cards` or `plain`; tones for pains or gains                                                               |
| `Pricing`        | plans side by side with price, inclusions and action; the `highlighted` one carries a border and its badge                                                                              |
| `ProductFeature` | one capability: copy and checked points beside a visual; `reverse` alternates                                                                                                           |
| `CaseStudy`      | header, cover, `ProjectBrief`, results as `Stat`s and numbered sections with a sticky index from `lg`                                                                                   |
| `ProjectGrid`    | projects as linked image cards with meta and tags; `featuredFirst` spans the first one                                                                                                  |
| `FaqSection`     | an `Accordion` of questions with an optional aside; `faqJsonLd` returns the schema.org data                                                                                             |
| `Statement`      | a large sentence with its development: manifesto, agitation; `inverse` and `center`                                                                                                     |
| `ProcessSteps`   | numbered steps with duration and copy, in a row from `lg`                                                                                                                               |
| `Agenda`         | follow-ups grouped by day, each with time, tone, status badge, meta and actions                                                                                                         |
| `ProcessGuide`   | a process as a checklist with the progress on top and instructions per step in a `Disclosure`; done or not, or four statuses (`onStatusChange`, `statusLabels`) with a link and actions; only numbered steps to read without `progressLabel` |

Images in `Hero`, `ProductFeature`, `CaseStudy` and `ProjectGrid` show whole (`object-fit:
contain`), never cropped, on the frame's subtle background.

A landing page is these organisms in the order the product chooses: `Hero`, `FeatureGrid` with
`tone="danger"` for the problem, `Statement` for the agitation or the manifesto, `ProductFeature`
for the solution, `ProcessSteps`, `FeatureGrid` for why us, `Pricing`, `FaqSection` and
`ContactBand`.

## Templates

Templates are page skeletons: they place regions, never decide what goes in them. Every region
is an optional slot except the main content, so each product chooses which cards, sections and
actions a screen shows, and in which order, by passing w-ui components into the slots. A region
that is not passed renders nothing. No template carries copy, data or behaviour of its own.

| Template         | Regions (all optional but `children`)                                         | With room                                |
| ---------------- | ----------------------------------------------------------------------------- | ---------------------------------------- |
| `AppShell`       | `sidebar`, `header`, `notices`, `breadcrumbs`, `children`, `footer`           | sidebar shown and sticky; below, hidden  |
| `ModulePage`     | `header`, `notices`, `children`, `footer`                                     | one column                               |
| `DashboardPage`  | `header`, `stats`, `children` (panels), `columns` 1 or 2                      | panels in two columns when `columns={2}` |
| `ListDetailPage` | `header`, `toolbar`, `children` (list), `detail`, `detailLabel`, `pagination` | list and sticky detail side by side      |
| `ArticlePage`    | `progress`, `header`, `cover`, `toc`, `children`, `aside`, `after`            | rails beside the reading column          |
| `ListingPage`    | `header`, `featured`, `toolbar`, `stickyToolbar`, `children`, `pagination`    | one column                               |
| `ProfilePage`    | `header`, `children`, `aside`                                                 | aside beside the content                 |
| `LegalPage`      | `header`, `children`, `footer`                                                | text capped at `--w-layout-reading`      |
| `AuthPanel`      | see [Authentication](#authentication)                                         | centred card                             |

`AppShell` follows the window (1024 px), or its `layout`; the other templates follow their own
width (896 px). With less room every region stacks in the order above. `AppShell` gives its
`<main>` an id (`mainId`, `main` by default), where a skip link goes. Each template takes `ref`,
`className` and native attributes. The pieces that usually fill them:

- `PageHeader`: title with optional eyebrow, description, meta, actions, media and stats;
  `size="lg"` for publishing pages.
- `StatGrid`: a row of `Stat` figures, framed in cards unless `framed={false}`, wrapping from
  one column on phones. An item with `href` becomes a link named by its label.
- `SectionCard` (molecule): a `Card` with a title, optional badge, description and actions, and
  a body that stacks whatever it is given.

A screen a product needs that no template fits becomes a new template here, never a local
layout.
