import { render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { ArticlePage } from '@/components/templates/article-page';

const part = (name: string) => document.querySelector(`[data-part="${name}"]`);

describe('ArticlePage', () => {
  it('is an article with a complementary side (WCAG 1.3.1)', () => {
    render(
      <ArticlePage header="title" aside="author">
        body
      </ArticlePage>,
    );
    expect(screen.getByRole('article')).toHaveTextContent('body');
    expect(screen.getByRole('complementary')).toHaveTextContent('author');
  });

  it('keeps the order of the screen (WCAG 1.3.2)', () => {
    const { container } = render(
      <ArticlePage
        after=" more"
        aside=" author"
        cover="image "
        header="title "
        progress="bar "
        toc="contents "
      >
        body
      </ArticlePage>,
    );
    expect(container).toHaveTextContent('bar title image contents body author more');
  });

  it('leaves no space for a part that is not given', () => {
    const { rerender } = render(<ArticlePage header="title">body</ArticlePage>);
    for (const name of ['progress', 'cover', 'toc', 'after']) expect(part(name)).toBeNull();
    rerender(
      <ArticlePage after="m" cover="c" header="h" progress="p" toc="t">
        body
      </ArticlePage>,
    );
    for (const name of ['progress', 'cover', 'toc', 'after'])
      expect(part(name)).toBeInTheDocument();
  });

  it('makes room only for the sides it has', () => {
    const columns = () => part('layout')!.className.match(/@4xl:grid-cols-\[\S+\]/)?.[0];
    const { rerender } = render(<ArticlePage header="h">body</ArticlePage>);
    expect(columns()).toBeUndefined();
    rerender(
      <ArticlePage header="h" toc="t">
        body
      </ArticlePage>,
    );
    expect(columns()).toMatch(/^@4xl:grid-cols-\[var\(--w-layout-rail\)_minmax\(\S+\)\)\]$/);
    rerender(
      <ArticlePage header="h" aside="a">
        body
      </ArticlePage>,
    );
    expect(columns()).toMatch(/^@4xl:grid-cols-\[minmax\(\S+_var\(--w-layout-rail\)\]$/);
    rerender(
      <ArticlePage header="h" aside="a" toc="t">
        body
      </ArticlePage>,
    );
    expect(columns()?.match(/layout-rail/g)).toHaveLength(2);
  });

  it('takes ref and native attributes', () => {
    const ref = vi.fn();
    const { container } = render(
      <ArticlePage header="title" children="body" ref={ref} className="extra" data-testid="root" />,
    );
    expect(ref).toHaveBeenCalledWith(container.firstElementChild);
    expect(screen.getByTestId('root')).toHaveClass('extra');
  });
});
