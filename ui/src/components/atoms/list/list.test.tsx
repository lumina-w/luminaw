import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { List, type ListMarker } from '@/components/atoms/list';
import { modes, pairContrast } from '@/tokens/contrast';

describe('List', () => {
  it('is a native list of its items (WCAG 1.3.1)', () => {
    render(
      <List aria-label="Included" marker="check">
        <li>One</li>
        <li>Two</li>
      </List>,
    );
    expect(screen.getByRole('list', { name: 'Included' })).toHaveAttribute('data-list', 'check');
    expect(screen.getAllByRole('listitem').map((item) => item.textContent)).toEqual(['One', 'Two']);
  });

  it('draws one mark per kind with CSS, so it is not read', () => {
    const kinds: ListMarker[] = ['dash', 'diamond', 'dot', 'check'];
    const seen = kinds.map((marker) => {
      const { container } = render(
        <List marker={marker}>
          <li>One</li>
        </List>,
      );
      expect(container.querySelector('svg')).toBeNull();
      return container.querySelector('ul')?.className;
    });
    expect(new Set(seen).size).toBe(kinds.length);
  });

  it('keeps its text at 4.5:1 in both themes (WCAG 1.4.3)', () => {
    for (const mode of modes)
      for (const background of ['bg-canvas', 'bg-surface'] as const)
        for (const foreground of ['text-primary'] as const)
          expect(
            pairContrast({ foreground, background }, mode),
            `${foreground} on ${background} in ${mode}`,
          ).toBeGreaterThanOrEqual(4.5);
  });
});
