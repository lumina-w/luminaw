import { render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { ArticleHeader } from '@/components/organisms/article-header';

describe('ArticleHeader', () => {
  it('has the title as the heading of the page (WCAG 1.3.1)', () => {
    render(<ArticleHeader title="Limits" />);
    expect(screen.getByRole('heading', { level: 1, name: 'Limits' })).toBeInTheDocument();
  });

  it('links the category by its name (WCAG 2.4.4)', () => {
    const { rerender } = render(
      <ArticleHeader title="Limits" category={{ label: 'Security', href: '#s' }} />,
    );
    expect(screen.getByRole('link', { name: 'Security' })).toHaveAttribute('href', '#s');
    rerender(<ArticleHeader title="Limits" category={{ label: 'Security' }} />);
    expect(screen.queryByRole('link')).toBeNull();
    expect(screen.getByText('Security')).toBeVisible();
  });

  it('shows the optional parts', () => {
    render(
      <ArticleHeader
        actions="Save"
        author={{ name: 'Ana' }}
        cover="Cover"
        description="Summary"
        meta={[{ id: 'd', children: 'Today' }]}
        title="Limits"
      />,
    );
    for (const text of ['Save', 'Ana', 'Cover', 'Summary', 'Today'])
      expect(screen.getByText(text)).toBeVisible();
  });

  it('takes ref and native attributes', () => {
    const ref = vi.fn();
    const { container } = render(
      <ArticleHeader title="Limits" ref={ref} className="extra" data-testid="root" />,
    );
    expect(ref).toHaveBeenCalledWith(container.firstElementChild);
    expect(screen.getByTestId('root')).toHaveClass('extra');
  });
});
