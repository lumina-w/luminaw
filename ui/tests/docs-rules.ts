// The rules every component Docs page follows, as functions that return the problems they find, so
// tests/component-docs.test.ts checks the real pages and tests/docs-rules.test.ts proves that a bad
// page fails.

/** The body of an H2 section, up to the next H2 or the end of the page. */
export function section(docs: string, name: string): string {
  const start = docs.indexOf(`\n## ${name}\n`);
  if (start === -1) return '';
  const body = docs.slice(start + name.length + 5);
  const end = body.indexOf('\n## ');
  return end === -1 ? body : body.slice(0, end);
}

/**
 * A desktop layout (a story drawn on the DesktopFrame of src/foundations/desktop-frame.tsx) is
 * always the full width of the page, light above dark: a DesktopPreview. Never side by side, and
 * nothing else takes that block.
 */
export function desktopProblems(docs: string, desktopStories: ReadonlySet<string>): string[] {
  const problems: string[] = [];
  for (const [preview, kind, story] of docs.matchAll(
    /<(ThemePreview|DesktopPreview) of=\{\w+Stories\.(\w+)\}[^>]*>/g,
  )) {
    const stacked = kind === 'DesktopPreview';
    if (story && desktopStories.has(story) && !stacked)
      problems.push(`${story} is a desktop layout shown side by side: ${preview}`);
    if (story && !desktopStories.has(story) && stacked)
      problems.push(`${story} is not drawn on the DesktopFrame: ${preview}`);
  }
  return problems;
}

/** Stories draw a desktop layout on the shared DesktopFrame, never scaled by hand. */
export function storyProblems(stories: string): string[] {
  const problems: string[] = [];
  if (/\bzoom\b/.test(stories)) problems.push('a story scales itself with zoom');
  if (stories.includes('data-desktop-preview'))
    problems.push('a story marks its own desktop preview instead of using the DesktopFrame');
  return problems;
}

/**
 * Owner rule: a Tooltip bubble escapes its container. It renders in a portal, outside the root of
 * the component that shows it, so no overflow, table cell, card or preview frame clips it. Returns
 * a problem for every open bubble (`data-tooltip-content`) mounted inside `root`.
 */
export function tooltipContainmentProblems(root: Element): string[] {
  return [...root.ownerDocument.querySelectorAll('[data-tooltip-content]')]
    .filter((bubble) => root.contains(bubble))
    .map((bubble) => `the tooltip "${bubble.textContent ?? ''}" renders inside its component`);
}

const overflowClass = /\boverflow-(hidden|clip|auto|scroll|x-\w+|y-\w+)\b/;

/**
 * The source side of the tooltip rule: the bubble sits in a Radix Portal, and no component wraps
 * a Tooltip in its own overflow container through the Tooltip's `className`.
 */
export function tooltipSourceProblems(source: string): string[] {
  const problems: string[] = [];
  if (source.includes('data-tooltip-content') && !/<\w+\.Portal\b/.test(source))
    problems.push('the tooltip bubble is not rendered in a portal');
  for (const [tag] of source.matchAll(/<Tooltip\b[^>]*>/g))
    if (overflowClass.test(tag)) problems.push(`a Tooltip is its own overflow container: ${tag}`);
  return problems;
}

/** Every CSS rule of a stylesheet, with its selector and its declarations. */
function cssRules(css: string): { selector: string; body: string }[] {
  return [...css.replace(/\/\*[\s\S]*?\*\//g, '').matchAll(/([^{}]+)\{([^{}]*)\}/g)].map(
    ([, selector = '', body = '']) => ({ selector: selector.trim().replace(/\s+/g, ' '), body }),
  );
}

/** The rules whose selector reaches a table cell. */
function cellRules(css: string): { selector: string; body: string }[] {
  return cssRules(css).filter(({ selector }) => /\b(th|td)\b/.test(selector));
}

/** A selector without its functional pseudo-classes, `:not(…)` and `:has(…)` included. */
function bareSelector(selector: string): string {
  let bare = selector;
  while (/\([^()]*\)/.test(bare)) bare = bare.replace(/\([^()]*\)/g, '');
  return bare;
}

/** The rules whose selector ends on a table itself (not its cells). */
function tableRules(css: string): { selector: string; body: string }[] {
  return cssRules(css).filter(({ selector }) =>
    bareSelector(selector)
      .split(',')
      .some((part) => /(^|[\s>])table([:[.][^\s>]*)?$/.test(part.trim())),
  );
}

/**
 * Owner rule: everything in a docs table is centered both ways, header cells included. The docs
 * styles center every page table cell once, and no other rule for a cell sets another alignment.
 */
export function tableCenteringProblems(css: string): string[] {
  const rules = cellRules(css);
  const problems: string[] = [];
  const base = rules.find(
    ({ selector, body }) =>
      /table :is\(th, td\)/.test(selector) &&
      /text-align:\s*center/.test(body) &&
      /vertical-align:\s*middle/.test(body),
  );
  if (!base) problems.push('no rule centers every docs table cell (text-align and vertical-align)');
  const tables = tableRules(css);
  if (!tables.some(({ body }) => /(^|[\s;])width:\s*100%/.test(body)))
    problems.push('no rule gives every docs table the full width');
  for (const { selector, body } of tables)
    for (const [, value] of body.matchAll(/(?:^|[\s;])width:\s*([^;]+);/g))
      if (value?.trim() !== '100%') problems.push(`${selector} sets width: ${value?.trim()}`);
  for (const { selector, body } of rules) {
    for (const [, value] of body.matchAll(/text-align:\s*([\w-]+)/g))
      if (value !== 'center') problems.push(`${selector} sets text-align: ${value}`);
    for (const [, value] of body.matchAll(/vertical-align:\s*([\w-]+)/g))
      if (value !== 'middle') problems.push(`${selector} sets vertical-align: ${value}`);
  }
  return problems;
}

/** The docs blocks never align a table cell, or what is in it, off the center, nor narrow a table. */
export function blockAlignmentProblems(source: string): string[] {
  const problems = [
    ...source.matchAll(/\b(text-(left|right|start|end)|align-(top|bottom|baseline))\b/g),
  ].map(([name]) => `the docs blocks align with ${name ?? ''}`);
  for (const [table] of source.matchAll(/<table\b[^>]*>/g))
    if (/\b(w-(fit|auto|max|min)|inline-table|max-w-\S+)\b/.test(table))
      problems.push(`a docs table is narrower than its column: ${table}`);
  return problems;
}

const wordBreaks =
  /\b(break-all|break-words|truncate|text-ellipsis|line-clamp-\d+)\b|overflow-wrap:\s*(anywhere|break-word)|overflowWrap:\s*'(anywhere|break-word)'|word-break:\s*break-(all|word)|wordBreak:\s*'break-(all|word)'|text-overflow:\s*ellipsis|hyphens:\s*auto/g;

/**
 * Owner rule: text in a docs table is never cut and never broken inside a word. No truncate or
 * ellipsis, and no break-all, break-words or overflow-wrap anywhere, in the docs blocks or in a
 * docs stylesheet rule for tables; code breaks only at its separators (BreakableCode).
 */
export function wordBreakProblems(source: string, kind: 'css' | 'tsx'): string[] {
  const scope =
    kind === 'css'
      ? [...cellRules(source), ...tableRules(source)].map(({ body }) => body).join('\n')
      : source;
  return [...scope.matchAll(wordBreaks)].map(
    ([found]) => `text in a docs table breaks with ${found}`,
  );
}

/** An MDX page leaves its tables centered: no left or right column, no alignment of its own. */
export function mdxTableAlignmentProblems(docs: string): string[] {
  const problems: string[] = [];
  for (const [row] of docs.matchAll(/^\|(?:\s*:?-{3,}:?\s*\|)+\s*$/gm))
    if (
      [...row.matchAll(/:?-{3,}:?/g)].some(([cell]) => cell.startsWith(':') !== cell.endsWith(':'))
    )
      problems.push(`a markdown table aligns a column: ${row.trim()}`);
  for (const [cell] of docs.matchAll(/<t[hd]\b[^>]*>/g))
    if (/\balign=|textAlign|text-align|verticalAlign|vertical-align/.test(cell))
      problems.push(`a table cell sets its own alignment: ${cell}`);
  return problems;
}

const practiceClasses = ['flex', 'items-center', 'justify-center', 'text-center'];
const offCenter =
  /\b(justify-(start|end|between|around|evenly)|items-(start|end|baseline)|self-(start|end)|text-(left|right|start|end))\b/g;

/**
 * Owner rule: Do and don't is centered both ways, its headings, texts and examples. The shared
 * PracticeExample centers what it holds, and no page aligns a Do and don't example off the center.
 */
export function practiceCenteringProblems(example: Element | null, docs = ''): string[] {
  const problems: string[] = [];
  if (!example) problems.push('no PracticeExample rendered');
  else
    for (const name of practiceClasses)
      if (!example.classList.contains(name)) problems.push(`PracticeExample lacks ${name}`);
  for (const [found] of section(docs, "Do and don't").matchAll(offCenter))
    problems.push(`Do and don't aligns off the center with ${found}`);
  return problems;
}

/** The twelve H2 sections of a component page, in order. */
export const standardSections = [
  'Overview',
  'When to use',
  'Anatomy',
  'Variants',
  'Sizes',
  'States',
  'Responsive',
  'Shared tokens',
  'Props',
  'Accessibility',
  'Content',
  "Do and don't",
] as const;

/**
 * The component folders not yet moved to the standard: no Docs page, and their stories still draw
 * both surfaces. The list only shrinks; every other folder follows standardPageProblems.
 */
export const legacyPages: ReadonlySet<string> = new Set([
  'atoms/avatar',
  'atoms/badge',
  'atoms/chip',
  'atoms/choice-chip',
  'atoms/code',
  'atoms/divider',
  'atoms/eyebrow',
  'atoms/floating-button',
  'atoms/form',
  'atoms/icon',
  'atoms/icon-button',
  'atoms/index-number',
  'atoms/kbd',
  'atoms/marker',
  'atoms/nav-link',
  'atoms/price',
  'atoms/progress-bar',
  'atoms/select',
  'atoms/skeleton',
  'atoms/slider',
  'atoms/spinner',
  'atoms/status-dot',
  'atoms/switch',
  'atoms/tag',
  'atoms/text',
  'atoms/text-link',
  'atoms/toggles',
  'atoms/tooltip',
  'atoms/visually-hidden',
  'molecules/action-bar',
  'molecules/approval-item',
  'molecules/avatar-upload',
  'molecules/bento',
  'molecules/breadcrumbs',
  'molecules/byline',
  'molecules/card',
  'molecules/chip-list',
  'molecules/code-block',
  'molecules/composer',
  'molecules/cookie-consent',
  'molecules/data-state',
  'molecules/date-input',
  'molecules/dialog',
  'molecules/disclosure',
  'molecules/dropdown-menu',
  'molecules/empty-state',
  'molecules/field',
  'molecules/figure',
  'molecules/file-upload',
  'molecules/floating-actions',
  'molecules/logo',
  'molecules/marquee',
  'molecules/meta',
  'molecules/money',
  'molecules/notice',
  'molecules/page-loader',
  'molecules/pagination',
  'molecules/project-brief',
  'molecules/quote',
  'molecules/responsive-tabs',
  'molecules/row',
  'molecules/search-field',
  'molecules/section-card',
  'molecules/section-header',
  'molecules/segmented-filter',
  'molecules/share-actions',
  'molecules/social-links',
  'molecules/stat',
  'molecules/stepper',
  'molecules/tabs',
  'molecules/tag-input',
  'molecules/toast',
  'organisms/agenda',
  'organisms/article-header',
  'organisms/author-card',
  'organisms/bar-chart',
  'organisms/case-study',
  'organisms/code-verification',
  'organisms/cohort-grid',
  'organisms/comments',
  'organisms/contact-band',
  'organisms/conversation',
  'organisms/data-table',
  'organisms/detail-dialog',
  'organisms/faq-section',
  'organisms/feature-grid',
  'organisms/featured-post',
  'organisms/filter-toolbar',
  'organisms/footer',
  'organisms/form',
  'organisms/hero',
  'organisms/invitation',
  'organisms/line-chart',
  'organisms/markdown-editor',
  'organisms/module-search',
  'organisms/navbar',
  'organisms/newsletter',
  'organisms/not-found',
  'organisms/notification-list',
  'organisms/page-header',
  'organisms/password-recovery',
  'organisms/pricing',
  'organisms/process-guide',
  'organisms/process-steps',
  'organisms/product-feature',
  'organisms/project-grid',
  'organisms/prose',
  'organisms/reading-progress',
  'organisms/record-list',
  'organisms/related-posts',
  'organisms/schema-form',
  'organisms/sidebar',
  'organisms/sign-in-form',
  'organisms/sign-up-form',
  'organisms/social-sign-in',
  'organisms/sparkline',
  'organisms/stage-board',
  'organisms/stat-grid',
  'organisms/statement',
  'organisms/table-of-contents',
  'organisms/timeline',
  'organisms/two-factor-setup',
  'templates/app-shell',
  'templates/article-page',
  'templates/auth-panel',
  'templates/dashboard-page',
  'templates/legal-page',
  'templates/list-detail-page',
  'templates/listing-page',
  'templates/module-page',
  'templates/profile-page',
]);

/** The H3 blocks of a section: each heading with the text up to the next H3. */
function blocks(body: string): { name: string; text: string }[] {
  return [...body.matchAll(/^### (.+)\n([\s\S]*?)(?=^### |(?![\s\S]))/gm)].map(
    ([, name = '', text = '']) => ({ name, text }),
  );
}

/**
 * The page standard: the 12 H2 sections in order; Anatomy with one light-only preview of the
 * Playground; Variants, Sizes, States and Responsive as H3 blocks, never tables, each with its
 * when-to-use lines (Applies and Behaviour for Responsive), a light and dark preview and a
 * ComponentTokens table of that block's tokens.
 */
export function standardPageProblems(docs: string): string[] {
  const problems: string[] = [];
  const found = [...docs.matchAll(/^## (.+)$/gm)].map(([, name]) => name);
  if (found.join('|') !== standardSections.join('|'))
    problems.push(`H2 sections are ${found.join(', ')}; expected ${standardSections.join(', ')}`);
  const anatomy = section(docs, 'Anatomy');
  const previews = [...anatomy.matchAll(/<(ThemePreview|DesktopPreview)\b[^>]*>/g)];
  if (
    previews.length !== 1 ||
    !/of=\{\w+Stories\.Playground\} layout="light"/.test(previews[0]?.[0] ?? '')
  )
    problems.push(
      'Anatomy needs exactly one <ThemePreview of={…Stories.Playground} layout="light" />',
    );
  for (const name of ['Variants', 'Sizes', 'States', 'Responsive']) {
    const body = section(docs, name);
    if (body.includes('<table')) problems.push(`${name} is a table; it takes H3 blocks`);
    const items = blocks(body);
    if (items.length === 0) problems.push(`${name} has no H3 block`);
    const lines =
      name === 'Responsive'
        ? ['**Applies:**', '**Behaviour:**']
        : ['**When to use:**', '**When not to use:**'];
    for (const { name: item, text } of items) {
      for (const line of lines)
        if (!text.includes(line)) problems.push(`${name} › ${item} has no ${line} line`);
      if (!/<(ThemePreview|DesktopPreview)\b/.test(text))
        problems.push(`${name} › ${item} has no preview`);
      if (!text.includes('<ComponentTokens')) problems.push(`${name} › ${item} has no token table`);
    }
  }
  return problems;
}

/** The window widths a docs page is checked at: a phone, a tablet and a desktop. */
export const overflowWidths = [390, 800, 1440] as const;

/**
 * Run in the browser on a rendered docs page (it reads the layout, so it cannot run in jsdom): the
 * page must not scroll sideways, no preview card may clip its story and no table cell may spill
 * its content into the next one. Self-contained, so
 * Playwright can pass it to page.evaluate.
 */
export function docsOverflowProblems(): string[] {
  const problems: string[] = [];
  const page = document.documentElement;
  if (page.scrollWidth > page.clientWidth + 1) {
    const wide = Array.from(document.body.querySelectorAll<HTMLElement>('*')).filter((element) => {
      const parent = element.parentElement;
      return (
        element.getBoundingClientRect().right > page.clientWidth + 1 &&
        !!parent &&
        parent.getBoundingClientRect().right <= page.clientWidth + 1
      );
    });
    problems.push(
      `the page scrolls sideways (${page.scrollWidth} px in ${page.clientWidth} px): ${wide
        .slice(0, 3)
        .map(
          (element) =>
            `<${element.tagName.toLowerCase()}> "${element.textContent?.trim().slice(0, 30)}"`,
        )
        .join(', ')}`,
    );
  }
  for (const card of Array.from(document.querySelectorAll<HTMLElement>('[data-theme-preview]'))) {
    const box = card.getBoundingClientRect();
    // A part hidden by an overflow box inside the card, such as the moving loading bar of a
    // SkeletonRegion, is clipped by the story itself, not by the card.
    const clippedInside = (element: HTMLElement) => {
      for (
        let parent = element.parentElement;
        parent && parent !== card;
        parent = parent.parentElement
      ) {
        if (getComputedStyle(parent).overflowX === 'visible') continue;
        const frame = parent.getBoundingClientRect();
        if (frame.left >= box.left - 1 && frame.right <= box.right + 1) return true;
      }
      return false;
    };
    const clipped = Array.from(card.querySelectorAll<HTMLElement>('*')).find((element) => {
      const inner = element.getBoundingClientRect();
      return (
        inner.width > 0 &&
        (inner.left < box.left - 1 || inner.right > box.right + 1) &&
        getComputedStyle(element).position !== 'fixed' &&
        !clippedInside(element)
      );
    });
    if (clipped)
      problems.push(
        `a ${card.getAttribute('data-theme-preview')} preview clips its story (${Math.round(
          clipped.getBoundingClientRect().width,
        )} px in ${Math.round(box.width)} px)`,
      );
  }
  for (const cell of Array.from(document.querySelectorAll<HTMLElement>('td, th'))) {
    if (cell.closest('[data-theme-preview]')) continue;
    const box = cell.getBoundingClientRect();
    const spilled = Array.from(cell.querySelectorAll<HTMLElement>('*')).find((element) => {
      const inner = element.getBoundingClientRect();
      return inner.width > 0 && (inner.left < box.left - 1 || inner.right > box.right + 1);
    });
    if (spilled)
      problems.push(
        `a table cell spills its content ("${spilled.textContent?.trim().slice(0, 30)}", ${Math.round(
          spilled.getBoundingClientRect().width,
        )} px in ${Math.round(box.width)} px)`,
      );
  }
  return problems;
}

/** The WCAG criteria the titles of a test file cite, as in it('… (WCAG 2.1.1, 2.4.7)'). */
export function citedCriteria(tests: string): string[] {
  const titles = [
    ...tests.matchAll(/\b(?:it|test)(?:\.each\([^)]*\))?\(\s*(['"`])((?:(?!\1)[^\\]|\\.)*)\1/g),
  ].map(([, , title]) => title ?? '');
  return [
    ...new Set(
      titles.flatMap((title) =>
        [...title.matchAll(/\(WCAG ([\d.,\s]+)\)/g)].flatMap(([, list]) =>
          (list ?? '')
            .split(',')
            .map((id) => id.trim())
            .filter(Boolean),
        ),
      ),
    ),
  ];
}

/** The bullets of the Accessibility section, each with the criterion it claims. */
function criterionBullets(docs: string): { id: string; text: string }[] {
  return [...section(docs, 'Accessibility').matchAll(/^- \[(\d\.\d+\.\d+) [^\n]*/gm)].map(
    ([text, id]) => ({ id: id ?? '', text }),
  );
}

/**
 * The guarantee of the Accessibility section lives in the tests: every criterion a page claims is
 * cited in the title of a test, and the page names no test or file ("Verified by"). With
 * allowNotYet (Foundations), a criterion still without its test says "Not yet verified by a
 * test:" and what will check it; a cited criterion may say it too, for the part still unchecked.
 */
export function citationProblems(docs: string, tests: string, allowNotYet = false): string[] {
  const cited = new Set(citedCriteria(tests));
  const problems: string[] = [];
  if (section(docs, 'Accessibility').includes('Verified by'))
    problems.push('Accessibility says "Verified by"; a test title cites the criterion instead');
  for (const { id, text } of criterionBullets(docs)) {
    if (/`[^`]*(\.(test|spec)\.tsx?|\/[\w-]+\.tsx?)`|`(src|tests|e2e)\//.test(text))
      problems.push(`WCAG ${id} names a test or a file; the bullet ends at the value it meets`);
    const pending = allowNotYet && text.includes('Not yet verified by a test:');
    if (!pending && !cited.has(id))
      problems.push(`WCAG ${id} is claimed in Accessibility but no test title cites (WCAG ${id})`);
  }
  return [...new Set(problems)];
}

/** A component page: every claimed criterion is cited by a test of the component. */
export function wcagCitationProblems(docs: string, tests: string): string[] {
  return citationProblems(docs, tests);
}
