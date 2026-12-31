import { render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { Footer } from '@/components/organisms/footer';

const groups = [
  {
    title: 'Company',
    links: [
      { href: '/about', label: 'About', current: true },
      { href: 'https://example.com', label: 'Blog', externalLabel: '(opens in a new tab)' },
    ],
  },
];

describe('Footer', () => {
  it('is the footer of the page with a named navigation per group (WCAG 1.3.1)', () => {
    render(<Footer brand="Acme" groups={groups} />);
    expect(screen.getByRole('contentinfo')).toHaveAttribute('data-footer', 'lumina');
    expect(screen.getByRole('navigation', { name: 'Company' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { level: 2, name: 'Company' })).toBeInTheDocument();
    expect(screen.getAllByRole('listitem')).toHaveLength(2);
  });

  it('says where each link goes (WCAG 2.4.4)', () => {
    render(<Footer brand="Acme" groups={groups} />);
    expect(screen.getByRole('link', { name: 'About' })).toHaveAttribute('aria-current', 'page');
    expect(screen.getByRole('link', { name: /Blog.*new tab/ })).toHaveAttribute('target', '_blank');
  });

  it('shows what goes with the logo and the end, and hides the large name', () => {
    render(
      <Footer
        bottom="Rights"
        brand="Acme"
        description="Software"
        feature="Highlight"
        newsletter="News"
        social="Networks"
        variant="wavival"
        wordmark="acme"
      />,
    );
    for (const text of ['Rights', 'Acme', 'Software', 'Highlight', 'News', 'Networks'])
      expect(screen.getByText(text)).toBeVisible();
    expect(screen.getByText('acme').closest('svg')).toHaveAttribute('aria-hidden', 'true');
    expect(screen.queryByRole('navigation')).toBeNull();
  });

  it('takes ref and native attributes', () => {
    const ref = vi.fn();
    const { container } = render(
      <Footer brand="Acme" ref={ref} className="extra" data-testid="root" />,
    );
    expect(ref).toHaveBeenCalledWith(container.firstElementChild);
    expect(screen.getByTestId('root')).toHaveClass('extra');
  });
});
