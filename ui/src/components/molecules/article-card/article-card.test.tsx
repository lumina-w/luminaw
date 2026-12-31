import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { ArticleCard, type ArticleCardProps } from '@/components/molecules/article-card';

const base: ArticleCardProps = {
  author: { name: 'Ana Torres' },
  category: { href: '/technology', label: 'Technology' },
  description: 'Three questions.',
  href: '/colour',
  image: { alt: 'Colour chart', src: '/colour.png' },
  onSave: () => undefined,
  saveLabel: 'Save the article',
  saved: false,
  title: 'How to choose a colour',
};

describe('ArticleCard', () => {
  it('links its title and its category (WCAG 1.3.1, 2.4.4)', () => {
    render(
      <ArticleCard {...base} className="mt-2" meta={[{ id: 'time', children: '6 min' }]} tall />,
    );
    const card = screen.getByRole('article');
    expect(card).toHaveClass('mt-2', 'lg:row-span-2');
    expect(card).toHaveAttribute('data-article-card', 'grid');
    expect(screen.getByRole('heading', { level: 3 })).toHaveTextContent('How to choose a colour');
    expect(screen.getByRole('link', { name: 'How to choose a colour' })).toHaveAttribute(
      'href',
      '/colour',
    );
    expect(screen.getByRole('link', { name: 'Technology' })).toHaveAttribute('href', '/technology');
    expect(screen.getByText('6 min')).toBeInTheDocument();
    expect(screen.getByRole('img', { name: 'Colour chart' })).toBeInTheDocument();
  });

  it('saves the article with a button that says its state (WCAG 4.1.2)', async () => {
    const onSave = vi.fn();
    const { rerender } = render(<ArticleCard {...base} layout="horizontal" onSave={onSave} />);
    const save = screen.getByRole('button', { name: 'Save the article' });
    expect(save).toHaveAttribute('aria-pressed', 'false');
    await userEvent.click(save);
    expect(onSave).toHaveBeenCalledOnce();
    rerender(<ArticleCard {...base} layout="horizontal" saveLabel="Remove from saved" saved />);
    expect(screen.getByRole('button', { name: 'Remove from saved' })).toHaveAttribute(
      'aria-pressed',
      'true',
    );
    expect(screen.getByRole('article')).toHaveAttribute('data-article-card', 'horizontal');
  });

  it('shows a featured article large, with its badge and its link', () => {
    const { rerender } = render(
      <ArticleCard
        {...base}
        featured
        featuredLabel="Featured"
        featuredMeta="6 min"
        readLabel="Read"
      />,
    );
    expect(screen.getByText('Featured')).toBeInTheDocument();
    expect(screen.getByText('6 min')).toBeInTheDocument();
    expect(screen.getByRole('heading', { level: 2 })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Read' })).toHaveAttribute('href', '/colour');
    rerender(
      <ArticleCard
        {...base}
        featured
        headingLevel={3}
        meta={[{ id: 'date', children: 'Today' }]}
      />,
    );
    expect(screen.getByText('Today')).toBeInTheDocument();
    expect(screen.queryByText('Featured')).toBeNull();
    expect(screen.queryByRole('link', { name: 'Read' })).toBeNull();
    expect(screen.getByRole('heading', { level: 3 })).toBeInTheDocument();
  });
});
