import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { ProductCard, type ProductCardProps } from '@/components/molecules/product-card';

const base: ProductCardProps = {
  action: { href: '/agenda', label: 'See Agenda' },
  description: 'People book online.',
  features: ['Takes bookings', 'Sends reminders'],
  featuresLabel: 'What it does',
  note: 'No card needed.',
  status: 'live',
  statusLabel: 'Available',
  tagline: 'Bookings for small teams',
  title: 'Agenda',
};

describe('ProductCard', () => {
  it('is an article with a heading, a named list and a link (WCAG 1.3.1, 2.4.4)', () => {
    const { container } = render(<ProductCard {...base} className="mt-2" />);
    expect(screen.getByRole('article')).toHaveClass('mt-2', 'border-t-success');
    expect(screen.getByRole('heading', { level: 2, name: 'Agenda' })).toBeInTheDocument();
    expect(screen.getByRole('list', { name: 'What it does' }).children).toHaveLength(2);
    const link = screen.getByRole('link', { name: 'See Agenda' });
    expect(link).toHaveAttribute('href', '/agenda');
    expect(link).toHaveAttribute('data-button', 'primary');
    expect(screen.getByText('No card needed.').tagName).toBe('EM');
    expect(container.querySelector('[data-card-media]')).toBeNull();
  });

  it('says its status in words, not only with its border (WCAG 1.4.1)', () => {
    render(<ProductCard {...base} status="soon" statusLabel="Coming soon" />);
    expect(screen.getByText('Coming soon')).toBeInTheDocument();
    expect(screen.getByRole('article')).toHaveClass('border-dashed');
    expect(screen.getByRole('link')).toHaveAttribute('data-button', 'secondary');
  });

  it('takes an image, chips and another heading level', () => {
    render(
      <ProductCard
        {...base}
        chips={[{ value: 'web', label: 'Web' }]}
        headingLevel={3}
        image={{ alt: 'Agenda on a phone', src: '/agenda.png' }}
      />,
    );
    expect(screen.getByRole('img', { name: 'Agenda on a phone' })).toBeInTheDocument();
    expect(screen.getByText('Web')).toBeInTheDocument();
    expect(screen.getByRole('heading', { level: 3 })).toBeInTheDocument();
  });
});
