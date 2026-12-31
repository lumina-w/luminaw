import { render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { ProjectGrid } from '@/components/organisms/project-grid';

const items = [
  {
    id: '1',
    title: 'Agenda',
    href: '/agenda',
    image: { src: '/a.png', alt: 'Page' },
    tags: ['Django'],
    meta: '2026',
    description: 'Bookings',
  },
  { id: '2', title: 'Store', href: '/store' },
];

describe('ProjectGrid', () => {
  it('is a list with a heading per project (WCAG 1.3.1)', () => {
    render(<ProjectGrid items={items} level={3} />);
    expect(screen.getAllByRole('listitem')).toHaveLength(2);
    expect(screen.getByRole('heading', { level: 3, name: 'Agenda' })).toBeInTheDocument();
  });

  it('names each link with its project (WCAG 2.4.4)', () => {
    render(<ProjectGrid items={items} />);
    expect(screen.getAllByRole('link')).toHaveLength(2);
    expect(screen.getByRole('link', { name: 'Agenda' })).toHaveAttribute('href', '/agenda');
  });

  it('shows the facts and features the first one', () => {
    const { container } = render(<ProjectGrid items={items} featuredFirst />);
    for (const text of ['Django', '2026', 'Bookings']) expect(screen.getByText(text)).toBeVisible();
    expect(container.querySelectorAll('[data-project="featured"]')).toHaveLength(1);
  });

  it('takes ref and native attributes', () => {
    const ref = vi.fn();
    const { container } = render(
      <ProjectGrid items={items} ref={ref} className="extra" data-testid="root" />,
    );
    expect(ref).toHaveBeenCalledWith(container.firstElementChild);
    expect(screen.getByTestId('root')).toHaveClass('extra');
  });
});
