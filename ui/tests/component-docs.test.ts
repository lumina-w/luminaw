import { readFileSync, readdirSync } from 'node:fs';
import { composeStories } from '@storybook/react-vite';
import { cleanup, fireEvent, render } from '@testing-library/react';
import { type ComponentType, createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import {
  blockAlignmentProblems,
  deprecationProblems,
  desktopProblems,
  mdxTableAlignmentProblems,
  storyProblems,
  tableCenteringProblems,
  tooltipContainmentProblems,
  tooltipSourceProblems,
  standardPageProblems,
  legacyPages,
  wcagCitationProblems,
  wordBreakProblems,
} from '@tests/docs-rules';

// The components on the docs standard: every folder but those of legacyPages in @tests/docs-rules.
const components = ['atoms', 'molecules', 'organisms', 'templates'].flatMap((level) =>
  readdirSync(join('src/components', level), { withFileTypes: true })
    .filter((entry) => entry.isDirectory() && !legacyPages.has(`${level}/${entry.name}`))
    .map((entry) => join('src/components', level, entry.name, entry.name)),
);

const storyModules = import.meta.glob<Parameters<typeof composeStories>[0]>(
  '/src/components/*/*/*.stories.tsx',
  { eager: true },
);

/** The stories of a component that render on the DesktopFrame, found by rendering each one. */
function desktopStories(base: string): Set<string> {
  const source = readFileSync(`${base}.stories.tsx`, 'utf8');
  if (!source.includes('desktop-frame')) return new Set();
  const module = storyModules[`/${base}.stories.tsx`];
  if (!module) throw new Error(`no stories module for ${base}`);
  return new Set(
    Object.entries(composeStories(module))
      .filter(([, Story]) =>
        renderToStaticMarkup(createElement(Story as ComponentType)).includes('data-desktop-frame'),
      )
      .map(([name]) => name),
  );
}

describe('component docs', () => {
  // Anatomy shows the component as it renders with no props set: its default variant, tone and size.
  it.each(components)('%s shows its default variant in Anatomy', (base) => {
    const stories = readFileSync(`${base}.stories.tsx`, 'utf8');
    expect(stories).toContain('export const Playground: Story = {};');
    const meta = /const meta = \{([\s\S]*?)\n\} satisfies/.exec(stories)?.[1] ?? '';
    expect(meta).not.toMatch(/^\s{4}(variant|tone|size|shape|orientation):/m);
  });

  // The owner's rule: the standard H2 sections in order, and Variants, Sizes, States and Responsive
  // as blocks with a light and dark preview, so every page reads the same way.
  it.each(components)('%s follows the page structure', (base) => {
    const docs = readFileSync(`${base}.mdx`, 'utf8');
    expect(standardPageProblems(docs)).toEqual([]);
  });

  // The owner's rule: every WCAG criterion a page claims is cited by a test of the component.
  it.each(components)('%s has a test for every criterion it claims', (base) => {
    const docs = readFileSync(`${base}.mdx`, 'utf8');
    expect(wcagCitationProblems(docs, readFileSync(`${base}.test.tsx`, 'utf8'))).toEqual([]);
  });

  // The owner's rule for desktop layouts: drawn on a real 1280 px screen (the shared DesktopFrame),
  // shown full width with light above dark, never side by side and never scaled by hand.
  it.each(components)('%s shows its desktop layouts full width', (base) => {
    expect(storyProblems(readFileSync(`${base}.stories.tsx`, 'utf8'))).toEqual([]);
    const desktop = desktopStories(base);
    expect(desktopProblems(readFileSync(`${base}.mdx`, 'utf8'), desktop)).toEqual([]);
  });

  // Design System Documentation Standard, section 6, Completeness: a page names and links every
  // library component its source renders, so a reader knows what it is built from.
  it.each(components)('%s links every library component its source uses', (base) => {
    const folder = base.slice(0, base.lastIndexOf('/'));
    const own = folder.replace('src/components/', '');
    const sources = readdirSync(folder)
      .filter((file) => /\.tsx?$/.test(file) && !/\.(test|stories)\.tsx?$/.test(file))
      .map((file) => readFileSync(join(folder, file), 'utf8'))
      .join('\n');
    const used = new Set(
      [...sources.matchAll(/from '@\/components\/([a-z]+)\/([a-z-]+)/g)]
        .map(([, layer, name]) => `${layer}/${name}`)
        .filter((path) => path !== own),
    );
    const docs = readFileSync(`${base}.mdx`, 'utf8');
    for (const path of used) {
      const [layer, name] = path.split('/');
      expect(docs, `${own} uses ${path}`).toContain(
        `?path=/docs/${layer}-${name?.replaceAll('-', '')}--docs`,
      );
    }
  });

  // Design system standard, sections 7 and 9: one status everywhere, and a deprecated component or
  // prop names its replacement, the version that removes it and warns in development.
  it.each(components)('%s says its status and what it retires', (base) => {
    const folder = base.slice(0, base.lastIndexOf('/'));
    const sources = readdirSync(folder)
      .filter((file) => /\.tsx?$/.test(file) && !/\.(test|stories)\.tsx?$/.test(file))
      .map((file) => readFileSync(join(folder, file), 'utf8'))
      .join('\n');
    const docs = readFileSync(`${base}.mdx`, 'utf8');
    const stories = readFileSync(`${base}.stories.tsx`, 'utf8');
    expect(deprecationProblems(docs, stories, sources)).toEqual([]);
  });

  // The owner's rule for docs tables: everything in them is centered both ways, set once in the
  // docs styles and never undone by a block or a page.
  it('centers every docs table cell', () => {
    expect(tableCenteringProblems(readFileSync('.storybook/docs.css', 'utf8'))).toEqual([]);
    expect(blockAlignmentProblems(readFileSync('src/foundations/blocks.tsx', 'utf8'))).toEqual([]);
  });

  // The owner's rule for docs tables: text wraps only between words, never cut, and code breaks
  // only at its separators.
  it('never cuts or breaks a word in a docs table', () => {
    expect(wordBreakProblems(readFileSync('.storybook/docs.css', 'utf8'), 'css')).toEqual([]);
    expect(wordBreakProblems(readFileSync('src/foundations/blocks.tsx', 'utf8'), 'tsx')).toEqual(
      [],
    );
  });

  it.each(components)('%s leaves its tables centered', (base) => {
    expect(mdxTableAlignmentProblems(readFileSync(`${base}.mdx`, 'utf8'))).toEqual([]);
  });

  // The owner's rule for tooltips: the bubble escapes its component (a portal), so no overflow,
  // table cell, card or preview frame clips it. Every story of a component that shows a Tooltip is
  // rendered, each tooltip is opened by focus, and its bubble must sit outside the story's root.
  const withTooltip = components.filter((base) => {
    const folder = base.slice(0, base.lastIndexOf('/'));
    return readdirSync(folder)
      .filter((file) => /\.tsx$/.test(file) && !/\.(test|stories)\.tsx$/.test(file))
      .some((file) =>
        /<Tooltip\b|data-tooltip-content/.test(readFileSync(join(folder, file), 'utf8')),
      );
  });

  it.each(withTooltip)('%s shows its tooltips outside the component', (base) => {
    const folder = base.slice(0, base.lastIndexOf('/'));
    for (const file of readdirSync(folder).filter((name) => /^[^.]+\.tsx$/.test(name)))
      expect(tooltipSourceProblems(readFileSync(join(folder, file), 'utf8'))).toEqual([]);

    const module = storyModules[`/${base}.stories.tsx`];
    if (!module) throw new Error(`no stories module for ${base}`);
    let opened = 0;
    for (const [name, Story] of Object.entries(composeStories(module))) {
      const { container, baseElement } = render(createElement(Story as ComponentType));
      // A floating component (Menu) portals its items, and their triggers, out of the story root.
      for (const trigger of baseElement.querySelectorAll('[data-tooltip-trigger]')) {
        fireEvent.focusIn(trigger);
        opened += document.querySelectorAll('[data-tooltip-content]').length > 0 ? 1 : 0;
        expect(tooltipContainmentProblems(container), `${base} ${name}`).toEqual([]);
      }
      cleanup();
    }
    expect(opened, `${base} has no story whose tooltip opens`).toBeGreaterThan(0);
  });
});
