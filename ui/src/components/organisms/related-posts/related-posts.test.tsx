import { render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { RelatedPosts } from '@/components/organisms/related-posts';

const items = [
  {
    id: '1',
    title: 'Limits',
    href: '/limits',
    image: { src: '/a.png', alt: 'Gate' },
    description: 'The idea',
    meta: [{ id: 't', children: '4 min' }],
  },
  { id: '2', title: 'Logs', href: '/logs' },
];

describe('RelatedPosts', () => {
  it('is a list with headings under the one of the section (WCAG 1.3.1)', () => {
    const { rerender } = render(<RelatedPosts title="More" items={items} />);
    expect(screen.getAllByRole('listitem').length).toBeGreaterThanOrEqual(2);
    expect(screen.getByRole('heading', { level: 3, name: 'Limits' })).toBeInTheDocument();
    rerender(<RelatedPosts title="More" items={items} level={3} />);
    expect(screen.getByRole('heading', { level: 4, name: 'Limits' })).toBeInTheDocument();
  });

  it('names each link with its article (WCAG 2.4.4)', () => {
    render(<RelatedPosts title="More" items={items} />);
    expect(screen.getByRole('link', { name: 'Logs' })).toHaveAttribute('href', '/logs');
    for (const text of ['The idea', '4 min']) expect(screen.getByText(text)).toBeVisible();
  });

  it('is not there with no articles', () => {
    const { container } = render(<RelatedPosts title="More" items={[]} />);
    expect(container).toBeEmptyDOMElement();
  });

  it('takes ref and native attributes', () => {
    const ref = vi.fn();
    const { container } = render(
      <RelatedPosts title="More" items={items} ref={ref} className="extra" data-testid="root" />,
    );
    expect(ref).toHaveBeenCalledWith(container.firstElementChild);
    expect(screen.getByTestId('root')).toHaveClass('extra');
  });
});
