import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { Breadcrumbs } from '@/components/molecules/breadcrumbs';

const items = [
  { label: 'Home', href: '/' },
  { label: 'Settings' },
  { label: 'Team', href: '/team' },
];

describe('Breadcrumbs', () => {
  it('is a named landmark with the path in order (WCAG 1.3.1)', () => {
    render(<Breadcrumbs className="mt-2" items={items} />);
    expect(screen.getByRole('navigation', { name: 'Breadcrumb' })).toHaveClass('mt-2');
    expect(screen.getAllByRole('listitem').map((step) => step.textContent)).toEqual([
      'Home',
      'Settings',
      'Team',
    ]);
  });

  it('marks the last step as the current page, never a link (WCAG 2.4.8)', () => {
    render(<Breadcrumbs items={items} label="Ruta" />);
    expect(screen.getByRole('navigation', { name: 'Ruta' })).toBeInTheDocument();
    expect(screen.getAllByRole('link')).toHaveLength(1);
    expect(screen.getByText('Team')).toHaveAttribute('aria-current', 'page');
    expect(screen.getByText('Settings')).not.toHaveAttribute('aria-current');
  });

  it('hides the chevrons (WCAG 1.1.1)', () => {
    const { container } = render(<Breadcrumbs items={items} />);
    const chevrons = container.querySelectorAll('svg');
    expect(chevrons).toHaveLength(2);
    for (const chevron of chevrons) expect(chevron).toHaveAttribute('aria-hidden', 'true');
  });
});
