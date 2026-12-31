import { render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { PageHeader } from '@/components/organisms/page-header';

describe('PageHeader', () => {
  it('has the title as the heading of the page (WCAG 1.3.1)', () => {
    const { rerender } = render(<PageHeader title="Clients" />);
    expect(screen.getByRole('heading', { level: 1, name: 'Clients' })).toBeInTheDocument();
    rerender(<PageHeader title="Clients" level={2} />);
    expect(screen.getByRole('heading', { level: 2 })).toBeInTheDocument();
  });

  it('says what the screen is (WCAG 2.4.6)', () => {
    render(
      <PageHeader
        actions="Add"
        description="Companies"
        eyebrow="Sales"
        media="Photo"
        meta="24 active"
        stats="Figures"
        title="Clients"
      />,
    );
    for (const text of ['Add', 'Companies', 'Sales', 'Photo', '24 active', 'Figures'])
      expect(screen.getByText(text)).toBeVisible();
  });

  it('has a large size', () => {
    render(<PageHeader title="Blog" size="lg" />);
    expect(screen.getByRole('banner')).toHaveAttribute('data-page-header', 'lg');
  });

  it('takes ref and native attributes', () => {
    const ref = vi.fn();
    const { container } = render(
      <PageHeader title="Clients" ref={ref} className="extra" data-testid="root" />,
    );
    expect(ref).toHaveBeenCalledWith(container.firstElementChild);
    expect(screen.getByTestId('root')).toHaveClass('extra');
  });
});
