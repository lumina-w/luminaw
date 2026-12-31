import type { ComponentProps, ReactNode } from 'react';
import { Eyebrow } from '@/components/atoms/eyebrow/eyebrow';
import { Heading } from '@/components/atoms/heading/heading';
import { Text } from '@/components/atoms/text/text';
import {
  ProjectBrief,
  type ProjectBriefItem,
} from '@/components/molecules/project-brief/project-brief';
import { SectionHeader } from '@/components/molecules/section-header/section-header';
import { StatGrid, type StatGridItem } from '@/components/organisms/stat-grid/stat-grid';
import { TableOfContents } from '@/components/organisms/table-of-contents/table-of-contents';
import { cn } from '@/lib/cn';

export interface CaseStudySection {
  /** The text and the pictures of the section. */
  content: ReactNode;
  /** The anchor of the section, unique in the page. */
  id: string;
  /** A short label over the title, such as "Challenge". */
  label?: ReactNode;
  /** The title of the section, also used by the index. */
  title: string;
}

export interface CaseStudyProps extends Omit<
  ComponentProps<'article'>,
  'title' | 'children' | 'results'
> {
  /** What comes after the story: the next case or a contact band. */
  after?: ReactNode;
  /** The role, the time, the tools and the team. */
  brief?: readonly ProjectBriefItem[];
  /** A picture of the result, under the title. */
  cover?: ReactNode;
  /** The client or the product, over the title. */
  eyebrow?: ReactNode;
  /** Names the index of sections, such as "In this case"; without it there is no index. */
  indexLabel?: string;
  /** The figures of the result. */
  results?: readonly StatGridItem[];
  /** The title of the figures. */
  resultsTitle?: ReactNode;
  /** The story, in order: the problem, what was done and how it ended. */
  sections: readonly CaseStudySection[];
  /** The story in one or two sentences. */
  summary?: ReactNode;
  /** The title of the case. */
  title: ReactNode;
}

/** A project told in numbered sections, with its brief, its figures and an index. */
export function CaseStudy({
  after,
  brief,
  className,
  cover,
  eyebrow,
  indexLabel,
  results,
  resultsTitle,
  sections,
  summary,
  title,
  ...props
}: CaseStudyProps) {
  return (
    <article className={cn('@container min-w-0', className)} {...props}>
      <div className="grid gap-(--w-gap-4xl)">
        <header className="grid max-w-(--w-layout-reading) gap-(--w-gap-lg)">
          {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
          <Heading level={1} variant="display-lg">
            {title}
          </Heading>
          {summary && (
            <Text asChild variant="lead" tone="secondary">
              <div>{summary}</div>
            </Text>
          )}
        </header>
        {cover && <div className="min-w-0 [&_img]:object-contain">{cover}</div>}
        {brief && brief.length > 0 && <ProjectBrief items={brief} />}
        {results && results.length > 0 && (
          <div className="grid gap-(--w-gap-xl)">
            {resultsTitle && (
              <Heading level={2} variant="heading-md">
                {resultsTitle}
              </Heading>
            )}
            <StatGrid framed={false} items={results} />
          </div>
        )}
        <div
          className={cn(
            'grid min-w-0 gap-(--w-gap-4xl)',
            indexLabel && '@4xl:grid-cols-[var(--w-layout-rail)_minmax(0,1fr)]',
          )}
        >
          {indexLabel && (
            <TableOfContents
              className="sticky top-(--w-layout-scroll-padding) hidden self-start @4xl:grid"
              items={sections.map((section) => ({ id: section.id, label: section.title }))}
              label={indexLabel}
            />
          )}
          <div className="grid min-w-0 gap-(--w-gap-6xl)">
            {sections.map((section, position) => (
              <section
                key={section.id}
                aria-labelledby={section.id}
                className="grid min-w-0 gap-(--w-gap-xl)"
              >
                <SectionHeader
                  index={position + 1}
                  label={section.label}
                  title={
                    <span id={section.id} className="scroll-mt-(--w-layout-scroll-padding)">
                      {section.title}
                    </span>
                  }
                />
                <div className="grid min-w-0 gap-(--w-gap-lg)">{section.content}</div>
              </section>
            ))}
          </div>
        </div>
        {after}
      </div>
    </article>
  );
}
