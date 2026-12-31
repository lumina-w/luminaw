import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { render, screen } from '@testing-library/react';
import { Mail, Save } from 'lucide-react';
import { createElement } from 'react';
import sharp from 'sharp';
import { describe, expect, it } from 'vitest';
import { brands } from '@/brands';
import { Button, Heading, Icon } from '@/components/atoms';
import { Logo } from '@/components/molecules';
import { componentAnimations, measureAt, rulerScale } from '@/foundations/blocks';
import { markColors } from '@/foundations/mark-colors';
import { colorCatalog, scaleCatalog } from '@/tokens/catalog';
import { contrast, modes, nonTextPairs, pairContrast, textPairs } from '@/tokens/contrast';
import { timing } from '@/tokens/timing';
import { citationProblems } from '@tests/docs-rules';

const read = (path: string) => readFileSync(join(process.cwd(), path), 'utf8');
const value = (group: Parameters<typeof scaleCatalog>[0], name: string) =>
  scaleCatalog(group).find((token) => token.name === name)!.value;
const tokens = read('src/styles/tokens.css');
const [base = '', reduced = ''] = tokens.split('@media (prefers-reduced-motion: reduce)');
const animations = componentAnimations(read('src/styles/components.css'));

describe('foundation tokens', () => {
  it('provides a touch target at least 24 CSS pixels wide (WCAG 2.5.8)', () => {
    expect(measureAt(value('size', 'touch-target'), 360)).toBeGreaterThanOrEqual(24);
    expect(measureAt(value('size', 'control-md'), 360)).toBeGreaterThanOrEqual(
      measureAt(value('size', 'touch-target'), 360),
    );
  });

  it('removes all token durations under reduced motion (WCAG 2.3.3)', () => {
    for (const { property } of scaleCatalog('motion.duration'))
      expect(reduced).toContain(`${property}: 0ms;`);
  });

  it('plays every loop at most once under reduced motion (WCAG 2.2.2)', () => {
    const loops = animations.filter((animation) => animation.value.includes('infinite'));
    expect(loops.map(({ keyframes }) => keyframes)).toEqual([
      'w-marquee-scroll',
      'w-pulse',
      'w-pulse',
      'w-spin',
    ]);
    const stopped = loops.filter((animation) => animation.reduced === 'Stopped');
    expect(stopped.map(({ keyframes }) => keyframes)).toEqual([
      'w-marquee-scroll',
      'w-pulse',
      'w-spin',
    ]);
    expect(read('src/styles/theme.css')).toContain('animation-iteration-count: 1 !important;');
  });

  it('pulses slower than once a second (WCAG 2.3.1)', () => {
    expect(measureAt(value('motion.duration', 'pulse'), 360)).toBeGreaterThan(1000);
  });

  it('keeps timings under reduced motion, since they are not motion', () => {
    expect(base).toContain('--w-timing-toast-dwell: 5000ms;');
    expect(reduced).not.toContain('--w-timing-');
    expect(timing).toEqual({ tooltipDelay: 200, copiedDwell: 2000, toastDwell: 5000 });
  });

  it('scrolls a focused element clear of the header, under the layers above it (WCAG 2.4.11)', () => {
    expect(measureAt(value('layout', 'scroll-padding'), 360)).toBeGreaterThan(
      measureAt(value('layout', 'header-height'), 360),
    );
    const layers = ['base', 'raised', 'floating', 'header', 'overlay', 'modal', 'toast', 'loader'];
    const order = layers.map((name) => Number(value('z-index', name)));
    expect(order).toEqual([...new Set(order)].sort((a, b) => a - b));
  });

  it('draws the 2 px outline on every keyboard focus (WCAG 2.4.7)', () => {
    expect(read('src/styles/theme.css')).toMatch(
      /:focus-visible \{\s*outline: var\(--w-focus-ring-width\) solid var\(--w-color-focus-ring\);/,
    );
    expect(value('focus', 'ring-width')).toBe('2px');
  });

  it('writes every font size in rem, so text follows the browser setting (WCAG 1.4.4)', () => {
    const sizes = Array.from(tokens.matchAll(/--w-font-[a-z0-9-]+-size: ([^;]+);/g), ([, size]) =>
      size!.trim(),
    );
    expect(sizes.length).toBeGreaterThan(30);
    for (const size of sizes) expect(size).toMatch(/^(clamp\()?[\d.]+rem/);
  });
});

describe('color contrast', () => {
  for (const [pairs, minimum] of [
    [textPairs, 4.5],
    [nonTextPairs, 3],
  ] as const)
    for (const pair of pairs)
      for (const mode of modes)
        it(`${pair.foreground} on ${pair.background} meets ${minimum}:1 in ${mode} (WCAG 1.4.3, 1.4.11)`, () => {
          expect(pairContrast(pair, mode)).toBeGreaterThanOrEqual(minimum);
        });

  it.each(brands)('keeps the main color of the %s mark at 3:1 (WCAG 1.4.11)', (brand) => {
    const canvas = colorCatalog.find(({ name }) => name === 'bg-canvas')!;
    for (const mode of modes)
      expect(contrast(markColors[brand].main, canvas[mode].hex)).toBeGreaterThanOrEqual(3);
  });

  it.each(brands)('reads the colors of the %s mark from its published artwork', async (brand) => {
    const { data } = await sharp(`src/brands/${brand}/generated/logo-512.png`)
      .ensureAlpha()
      .raw()
      .toBuffer({ resolveWithObject: true });
    for (const color of Object.values(markColors[brand])) {
      const channels = [1, 3, 5].map((at) => parseInt(color.slice(at, at + 2), 16));
      let near = 0;
      for (let at = 0; at < data.length; at += 4)
        if (
          data[at + 3]! > 250 &&
          channels.every((channel, index) => Math.abs(channel - data[at + index]!) <= 8)
        )
          near += 1;
      expect(near, color).toBeGreaterThan(500);
    }
  });
});

describe('docs blocks', () => {
  it('resolves a fluid value at a viewport', () => {
    expect(measureAt('clamp(20px, 4vw, 48px)', 360)).toBe(20);
    expect(measureAt('clamp(20px, 4vw, 48px)', 768)).toBeCloseTo(30.72);
    expect(measureAt('clamp(20px, 4vw, 48px)', 1440)).toBe(48);
    expect(measureAt('47.5rem', 360)).toBe(760);
    expect(measureAt('cubic-bezier(0, 0, 1, 1)', 360)).toBeNaN();
  });

  it('shrinks every ruler by the same factor in a narrow column', () => {
    expect(rulerScale(1300, 1280)).toBe(1);
    expect(rulerScale(320, 1280)).toBe(0.25);
    expect(rulerScale(0, 1280)).toBe(1);
  });

  it('says what each animation is for', () => {
    const page = read('src/foundations/motion.mdx');
    for (const { keyframes } of animations) expect(page).toContain(`'${keyframes}':`);
  });
});

describe('iconography', () => {
  const components = (dir: string): string[] =>
    readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
      const path = join(dir, entry.name);
      if (entry.isDirectory()) return components(path);
      return /\.tsx$/.test(entry.name) ? [path] : [];
    });

  it('lists every Lucide icon a component or its stories import in the catalog', () => {
    const catalog = read('src/foundations/blocks.tsx')
      .split('export function IconCatalog()')[1]!
      .split('const icons = {')[1]!
      .split('};')[0]!;
    const listed = new Set(catalog.split(',').map((name) => name.trim()));
    const used = new Set(
      components('src/components').flatMap((file) =>
        Array.from(
          readFileSync(file, 'utf8').matchAll(/import \{([^}]*)\} from 'lucide-react'/g),
          ([, names = '']) =>
            names
              .split(',')
              .map((name) =>
                name
                  .trim()
                  .split(/\s+as\s+/)[0]!
                  .replace(/^type\s+/, ''),
              )
              .filter((name) => /^[A-Z]/.test(name) && !name.startsWith('Lucide')),
        ).flat(),
      ),
    );
    expect(used.size).toBeGreaterThan(10);
    expect([...used].filter((name) => !listed.has(name))).toEqual([]);
  });
});

// The criteria the Foundations pages claim, each proven here by the piece that applies it.
describe('foundation criteria', () => {
  // Every criterion a Foundations page claims is cited by a test here or in
  // e2e/foundations.a11y.spec.ts, or says what will check it.
  const tests = ['tests/foundations.test.ts', 'e2e/foundations.a11y.spec.ts'].map(read).join('\n');
  it.each(readdirSync('src/foundations').filter((file) => file.endsWith('.mdx')))(
    '%s cites a test for every criterion it claims',
    (file) => {
      expect(citationProblems(read(`src/foundations/${file}`), tests, true)).toEqual([]);
    },
  );

  it('names an icon that carries meaning and hides a decorative one (WCAG 1.1.1)', () => {
    render(
      createElement(
        'div',
        null,
        createElement(Icon, { icon: Mail, label: 'Email' }),
        createElement(Icon, { icon: Save }),
      ),
    );
    expect(screen.getAllByRole('img')).toHaveLength(1);
    expect(screen.getByRole('img', { name: 'Email' })).toBeInTheDocument();
  });

  it('hides the mark next to the brand name (WCAG 1.1.1)', () => {
    render(createElement(Logo, { brand: 'lumina-w', src: '/icon-192.png' }));
    expect(screen.queryByRole('img')).toBeNull();
    expect(screen.getByText('Lúmina W')).toBeInTheDocument();
  });

  it('names a button with an icon by its visible text alone (WCAG 2.5.3)', () => {
    render(createElement(Button, { icon: Save }, 'Save changes'));
    expect(screen.getByRole('button', { name: 'Save changes' })).toBeInTheDocument();
  });

  it('takes the heading level from level, never from the text style (WCAG 1.3.1)', () => {
    render(createElement(Heading, { level: 2, variant: 'display-lg' }, 'Invoices'));
    expect(screen.getByRole('heading', { level: 2, name: 'Invoices' })).toBeInTheDocument();
  });
});
