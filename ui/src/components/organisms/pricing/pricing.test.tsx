import { render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { Pricing } from '@/components/organisms/pricing';

const plans = [
  { id: '1', name: 'Start', price: '90', features: ['One person'], action: 'Choose Start' },
  {
    id: '2',
    name: 'Team',
    price: '240',
    priceNote: 'Yearly',
    description: 'For teams',
    features: ['Five people'],
    action: 'Choose Team',
    highlighted: true,
    badge: 'Most chosen',
  },
];

describe('Pricing', () => {
  it('is a list of plans with their headings (WCAG 1.3.1)', () => {
    const { rerender } = render(<Pricing title="Prices" plans={plans} />);
    expect(screen.getAllByRole('list')[0]?.children).toHaveLength(2);
    expect(screen.getByRole('heading', { level: 3, name: 'Team' })).toBeInTheDocument();
    rerender(<Pricing plans={plans} />);
    expect(screen.getByRole('heading', { level: 2, name: 'Team' })).toBeInTheDocument();
  });

  it('says in words which plan is recommended (WCAG 1.4.1)', () => {
    const { container } = render(<Pricing plans={plans} />);
    const marked = container.querySelectorAll('[data-plan="highlighted"]');
    expect(marked).toHaveLength(1);
    expect(marked[0]).toHaveTextContent('Most chosen');
  });

  it('shows the notes and the controls', () => {
    render(<Pricing plans={plans} controls="Monthly" footnote="With taxes" />);
    for (const text of ['Monthly', 'With taxes', 'Yearly', 'For teams', 'Five people'])
      expect(screen.getByText(text)).toBeVisible();
  });

  it('takes ref and native attributes', () => {
    const ref = vi.fn();
    const { container } = render(
      <Pricing plans={plans} ref={ref} className="extra" data-testid="root" />,
    );
    expect(ref).toHaveBeenCalledWith(container.firstElementChild);
    expect(screen.getByTestId('root')).toHaveClass('extra');
  });
});
