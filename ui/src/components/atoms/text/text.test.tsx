import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { Text, textStyles, textTones } from '@/components/atoms/text';
import { modes, pairContrast } from '@/tokens/contrast';

describe('Text', () => {
  it('is a paragraph of body copy in the primary tone by default (WCAG 1.3.1)', () => {
    render(<Text>Copy</Text>);
    const text = screen.getByText('Copy');
    expect(text.tagName).toBe('P');
    expect(text).toHaveClass('w-text--body-md', 'w-tone--primary');
  });

  it('puts any style and tone on another element', () => {
    render(
      <Text asChild className="mt-2" tone="link" variant="label-md">
        <span>Blue</span>
      </Text>,
    );
    const text = screen.getByText('Blue');
    expect(text.tagName).toBe('SPAN');
    expect(text).toHaveClass('w-text--label-md', 'w-tone--link', 'mt-2');
  });

  it('lists every text style of the tokens, each with its class', () => {
    const tokens = JSON.parse(readFileSync(resolve('src/tokens/tokens.tokens.json'), 'utf8'));
    expect([...textStyles]).toEqual(
      Object.keys(tokens.font.style).filter((key) => !key.startsWith('$')),
    );
    const css = readFileSync(resolve('src/styles/typography.css'), 'utf8');
    for (const style of textStyles) expect(css).toContain(`.w-text--${style} {`);
  });

  it('sizes every style in rem, so it follows the text size of the browser (WCAG 1.4.4)', () => {
    const css = readFileSync(resolve('src/styles/tokens.css'), 'utf8');
    for (const style of textStyles) {
      const size = new RegExp(`--w-font-${style}-size: ([^;]+);`).exec(css)?.[1];
      expect(size, style).toMatch(/rem|em/);
      expect(size, style).not.toContain('px');
    }
  });

  it('keeps every tone at 4.5:1 in both themes (WCAG 1.4.3)', () => {
    const colours = [
      'text-primary',
      'text-secondary',
      'text-link',
      'text-accent',
      'status-success',
      'status-warning',
      'status-danger',
      'status-info',
    ] as const;
    expect(textTones).toHaveLength(colours.length + 2);
    for (const mode of modes) {
      for (const foreground of colours)
        for (const background of ['bg-canvas', 'bg-surface'] as const)
          expect(
            pairContrast({ foreground, background }, mode),
            `${foreground} on ${background} in ${mode}`,
          ).toBeGreaterThanOrEqual(4.5);
      expect(
        pairContrast({ foreground: 'text-inverse', background: 'bg-inverse' }, mode),
      ).toBeGreaterThanOrEqual(4.5);
      expect(
        pairContrast({ foreground: 'text-on-action', background: 'action-primary' }, mode),
      ).toBeGreaterThanOrEqual(4.5);
    }
  });
});
