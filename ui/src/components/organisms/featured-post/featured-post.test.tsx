import { render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { FeaturedPost, type FeaturedPostProps } from '@/components/organisms/featured-post';

const props: FeaturedPostProps = { title: 'Limits', href: '/limits', readLabel: 'Read' };

describe('FeaturedPost', () => {
  it('names the link with the title (WCAG 2.4.4)', () => {
    render(<FeaturedPost {...props} />);
    expect(screen.getByRole('link', { name: 'Limits' })).toHaveAttribute('href', '/limits');
  });

  it('hides the button, which is only a sign (WCAG 4.1.2)', () => {
    render(<FeaturedPost {...props} />);
    expect(screen.queryByRole('button')).toBeNull();
    expect(screen.getByText('Read').closest('[aria-hidden="true"]')).not.toBeNull();
  });

  it('shows the image or the art in its place, and the rest', () => {
    const { rerender } = render(<FeaturedPost {...props} image={{ src: '/a.png', alt: 'Gate' }} />);
    expect(screen.getByRole('img', { name: 'Gate' })).toBeInTheDocument();
    rerender(
      <FeaturedPost
        {...props}
        art="Drawing"
        author={{ name: 'Ana', href: '/ana' }}
        description="Summary"
        eyebrow="Featured"
        level={3}
        meta={[{ id: 't', children: '6 min' }]}
      />,
    );
    expect(screen.getByRole('heading', { level: 3, name: 'Limits' })).toBeInTheDocument();
    for (const text of ['Drawing', 'Ana', 'Summary', 'Featured', '6 min'])
      expect(screen.getByText(text)).toBeVisible();
  });

  it('takes ref and native attributes', () => {
    const ref = vi.fn();
    const { container } = render(
      <FeaturedPost {...props} ref={ref} className="extra" data-testid="root" />,
    );
    expect(ref).toHaveBeenCalledWith(container.firstElementChild);
    expect(screen.getByTestId('root')).toHaveClass('extra');
  });
});
