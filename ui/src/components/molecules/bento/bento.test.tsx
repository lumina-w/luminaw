import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { Bento } from '@/components/molecules/bento';

describe('Bento', () => {
  it('fits its columns to the container, one on a phone (WCAG 1.4.10)', () => {
    render(<Bento data-testid="grid">One</Bento>);
    const grid = screen.getByTestId('grid');
    expect(grid.className).toContain('minmax(min(100%,15rem),1fr)');
    expect(grid).toHaveClass('gap-4');
  });

  it('keeps the list of its child (WCAG 1.3.1)', () => {
    render(
      <Bento asChild cells className="mt-2">
        <ul>
          <li>One</li>
        </ul>
      </Bento>,
    );
    expect(screen.getByRole('list')).toHaveClass('grid', 'gap-0', 'mt-2');
    expect(screen.getAllByRole('listitem')).toHaveLength(1);
  });
});
