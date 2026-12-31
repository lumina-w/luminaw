import { render, screen } from '@testing-library/react';
import { Code } from 'lucide-react';
import { describe, expect, it, vi } from 'vitest';
import { FeatureGrid } from '@/components/organisms/feature-grid';

const items = [
  {
    id: '1',
    title: 'Web',
    icon: Code,
    href: '#web',
    description: 'Sites',
    points: ['Tests'],
    meta: '4 weeks',
    action: 'See it',
  },
  { id: '2', title: 'Care' },
];

describe('FeatureGrid', () => {
  it('hides the icons (WCAG 1.1.1)', () => {
    const { container } = render(<FeatureGrid items={items} />);
    expect(container.querySelector('svg')).toHaveAttribute('aria-hidden', 'true');
  });

  it('is a list with headings under the one of the section (WCAG 1.3.1)', () => {
    const { rerender } = render(<FeatureGrid items={items} title="Services" />);
    expect(screen.getAllByRole('list')[0]?.children).toHaveLength(2);
    expect(screen.getByRole('heading', { level: 2, name: 'Services' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { level: 3, name: 'Care' })).toBeInTheDocument();
    rerender(<FeatureGrid items={items} />);
    expect(screen.getByRole('heading', { level: 2, name: 'Care' })).toBeInTheDocument();
  });

  it('shows every part of an item', () => {
    render(<FeatureGrid items={items} columns={2} tone="danger" variant="cards" />);
    expect(screen.getByRole('link', { name: 'Web' })).toHaveAttribute('href', '#web');
    for (const text of ['Sites', 'Tests', '4 weeks', 'See it'])
      expect(screen.getByText(text)).toBeVisible();
  });

  it('takes ref and native attributes', () => {
    const ref = vi.fn();
    const { container } = render(
      <FeatureGrid items={items} ref={ref} className="extra" data-testid="root" />,
    );
    expect(ref).toHaveBeenCalledWith(container.firstElementChild);
    expect(screen.getByTestId('root')).toHaveClass('extra');
  });
});
