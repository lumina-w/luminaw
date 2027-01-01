import { render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { StatGrid } from '@/components/organisms/stat-grid';

const items = [
  { value: '38', label: 'Prospects' },
  { value: '6', label: 'Launches' },
];

describe('StatGrid', () => {
  it('is a group when it has a name (WCAG 1.3.1)', () => {
    const { rerender } = render(<StatGrid items={items} label="This month" />);
    expect(screen.getByRole('group', { name: 'This month' })).toBeInTheDocument();
    rerender(<StatGrid items={items} />);
    expect(screen.queryByRole('group')).toBeNull();
  });

  it('keeps the order of the items (WCAG 1.3.2)', () => {
    const { container } = render(<StatGrid items={items} />);
    expect(container.textContent).toBe('38Prospects6Launches');
  });

  it('puts each figure in a card unless told not to', () => {
    const { container, rerender } = render(<StatGrid items={items} />);
    expect(container.querySelectorAll('[data-card]')).toHaveLength(2);
    rerender(<StatGrid items={items} framed={false} />);
    expect(container.querySelectorAll('[data-card]')).toHaveLength(0);
  });

  it('names the link of a figure with its label alone (WCAG 2.4.4)', () => {
    render(
      <StatGrid
        items={[
          { value: '38', label: 'Prospects', href: '/prospects' },
          { value: '6', label: 'Launches' },
        ]}
      />,
    );
    expect(screen.getAllByRole('link')).toHaveLength(1);
    const link = screen.getByRole('link', { name: 'Prospects' });
    expect(link).toHaveAttribute('href', '/prospects');
    expect(link.closest('[data-card]')).toHaveClass('relative');
  });

  it('takes ref and native attributes', () => {
    const ref = vi.fn();
    const { container } = render(
      <StatGrid items={items} ref={ref} className="extra" data-testid="root" />,
    );
    expect(ref).toHaveBeenCalledWith(container.firstElementChild);
    expect(screen.getByTestId('root')).toHaveClass('extra');
  });
});
