import type { ComponentProps, ReactNode } from 'react';
import { cn } from '@/lib/cn';

export interface ArticlePageProps extends ComponentProps<'article'> {
  /** What follows the article, in the whole width: comments, more posts. */
  after?: ReactNode;
  /** What goes beside the text, or after it when there is no room: the author. */
  aside?: ReactNode;
  /** The text, usually a Prose. */
  children: ReactNode;
  /** The image under the title, usually a Figure. */
  cover?: ReactNode;
  /** The title and the facts, usually an ArticleHeader. */
  header: ReactNode;
  /** How much is read, usually a ReadingProgress. */
  progress?: ReactNode;
  /** The headings, usually a TableOfContents; it goes before the text when there is no room. */
  toc?: ReactNode;
}

const sticky =
  '@4xl:sticky @4xl:top-[calc(var(--w-layout-header-height)+var(--w-offset-lg))] @4xl:self-start';

/** A long read, with what helps to follow it at both sides. */
export function ArticlePage({
  after,
  aside,
  children,
  className,
  cover,
  header,
  progress,
  toc,
  ...props
}: ArticlePageProps) {
  return (
    <article className={cn('grid min-w-0 grid-cols-1 gap-(--w-gap-2xl)', className)} {...props}>
      {progress && (
        <div data-part="progress" className="fixed inset-x-0 top-0 z-(--w-z-index-floating)">
          {progress}
        </div>
      )}
      {header}
      {cover && <div data-part="cover">{cover}</div>}
      <div className="@container min-w-0">
        <div
          data-part="layout"
          className={cn(
            'grid grid-cols-1 gap-(--w-gap-3xl) @4xl:justify-center',
            !aside &&
              Boolean(toc) &&
              '@4xl:grid-cols-[var(--w-layout-rail)_minmax(0,var(--w-layout-reading))]',
            !toc &&
              Boolean(aside) &&
              '@4xl:grid-cols-[minmax(0,var(--w-layout-reading))_var(--w-layout-rail)]',
            Boolean(toc && aside) &&
              '@4xl:grid-cols-[var(--w-layout-rail)_minmax(0,var(--w-layout-reading))_var(--w-layout-rail)]',
          )}
        >
          {toc && (
            <div data-part="toc" className={sticky}>
              {toc}
            </div>
          )}
          <div data-part="body" className="max-w-(--w-layout-reading) min-w-0">
            {children}
          </div>
          {aside && <aside className={cn('min-w-0', sticky)}>{aside}</aside>}
        </div>
      </div>
      {after && (
        <div data-part="after" className="grid grid-cols-1 gap-(--w-layout-section-compact)">
          {after}
        </div>
      )}
    </article>
  );
}
