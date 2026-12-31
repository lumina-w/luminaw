import { render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { AuthorCard } from '@/components/organisms/author-card';

describe('AuthorCard', () => {
  it('hides the photo, which repeats the name (WCAG 1.1.1)', () => {
    render(<AuthorCard name="Ana" />);
    expect(screen.queryByRole('img')).toBeNull();
  });

  it('is a region with a heading (WCAG 1.3.1)', () => {
    render(<AuthorCard name="Ana" href="/ana" />);
    expect(screen.getByRole('region', { name: 'Ana' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { level: 2, name: 'Ana' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Ana' })).toHaveAttribute('href', '/ana');
  });

  it('shows the profiles and the rest of the parts', () => {
    render(
      <AuthorCard
        action="Follow"
        bio="Writes"
        headline="Backend"
        label="Written by"
        links={[{ href: 'https://github.com', label: 'GitHub', icon: 'logo-github' }]}
        name="Ana"
      />,
    );
    expect(screen.getByRole('link', { name: 'GitHub' })).toBeInTheDocument();
    for (const text of ['Follow', 'Writes', 'Backend', 'Written by'])
      expect(screen.getByText(text)).toBeVisible();
  });

  it('takes ref and native attributes', () => {
    const ref = vi.fn();
    const { container } = render(
      <AuthorCard name="Ana" ref={ref} className="extra" data-testid="root" />,
    );
    expect(ref).toHaveBeenCalledWith(container.firstElementChild);
    expect(screen.getByTestId('root')).toHaveClass('extra');
  });
});
