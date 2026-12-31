import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { Card } from '@/components/molecules/card';

const cover = <img alt="Cover" src="/cover.png" />;

describe('Card', () => {
  it('is an article with a border and its padding (WCAG 1.3.1)', () => {
    const { rerender } = render(
      <Card className="mt-2" data-testid="card">
        Content
      </Card>,
    );
    const card = screen.getByRole('article');
    expect(card).toBe(screen.getByTestId('card'));
    expect(card).toHaveClass('border', 'p-6', 'mt-2');
    rerender(
      <Card padding="spacious" variant="flat">
        Content
      </Card>,
    );
    expect(card).toHaveClass('p-8');
    expect(card).not.toHaveClass('border');
    expect(card).toHaveAttribute('data-card', 'flat');
  });

  it('puts the media against the border or inside the padding', () => {
    const { container, rerender } = render(
      <Card bodyClassName="gap-1" media={cover} mediaClassName="w-1/2">
        <a href="/article">Article</a>
      </Card>,
    );
    const media = container.querySelector('[data-card-media]');
    const body = container.querySelector('[data-card-body]');
    expect(screen.getByRole('article')).toHaveClass('p-0');
    expect(media).toHaveClass('border-b', 'w-1/2');
    expect(body).toHaveClass('p-6', 'gap-1');
    expect(screen.getByRole('link', { name: 'Article' })).toHaveAttribute('href', '/article');
    rerender(
      <Card media={cover} mediaPlacement="inset">
        Product
      </Card>,
    );
    expect(screen.getByRole('article')).toHaveClass('p-6', 'gap-4');
    expect(media).not.toHaveClass('border-b');
    expect(body).not.toHaveClass('p-6');
  });

  it('makes its child the card and keeps the media and the content inside it', () => {
    const ref = { current: null as HTMLElement | null };
    const { container } = render(
      <Card asChild className="mine" media={cover} ref={ref}>
        <section aria-label="Plan">Content</section>
      </Card>,
    );
    const card = screen.getByRole('region', { name: 'Plan' });
    expect(card).toHaveClass('mine', 'bg-surface');
    expect(ref.current).toBe(card);
    expect(card).toContainElement(screen.getByRole('img', { name: 'Cover' }));
    expect(container.querySelector('[data-card-body]')).toHaveTextContent('Content');
  });
});
