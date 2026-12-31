import type { ComponentProps, ReactNode } from 'react';
import { Accordion } from '@/components/molecules/accordion/accordion';
import { SectionHeader } from '@/components/molecules/section-header/section-header';
import { cn } from '@/lib/cn';

export interface FaqItem {
  /** The answer. */
  answer: ReactNode;
  /** The answer as plain text, for the data that search engines read. */
  answerText?: string;
  /** The id of the question, unique in the page. */
  id: string;
  /** The question, as people ask it. */
  question: string;
}

export interface FaqSectionProps extends Omit<
  ComponentProps<'section'>,
  'title' | 'children' | 'defaultValue'
> {
  /** What to do when the answer is not there, beside or under the questions. */
  aside?: ReactNode;
  /** The id of the question open from the start. */
  defaultValue?: string;
  /** A short label over the title. */
  eyebrow?: ReactNode;
  /** The number of the section on the page, from 1. */
  index?: number;
  /** One or two sentences under the title. */
  intro?: ReactNode;
  /** The questions, the most asked first. */
  items: readonly FaqItem[];
  /** The title of the section. */
  title: ReactNode;
}

/** The schema.org data of a page of questions, with the items that carry `answerText`. */
export function faqJsonLd(items: readonly FaqItem[]): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items
      .filter((item) => item.answerText !== undefined)
      .map((item) => ({
        '@type': 'Question',
        name: item.question,
        acceptedAnswer: { '@type': 'Answer', text: item.answerText },
      })),
  };
}

/** The questions people ask before they decide, one open at a time. */
export function FaqSection({
  aside,
  className,
  defaultValue,
  eyebrow,
  index,
  intro,
  items,
  title,
  ...props
}: FaqSectionProps) {
  return (
    <section className={cn('@container min-w-0', className)} {...props}>
      <div
        className={cn(
          'grid gap-(--w-gap-3xl)',
          Boolean(aside) && '@4xl:grid-cols-[minmax(0,2fr)_minmax(0,1fr)] @4xl:gap-(--w-gap-5xl)',
        )}
      >
        <div className="grid min-w-0 content-start gap-(--w-gap-2xl)">
          <SectionHeader title={title} label={eyebrow} intro={intro} index={index} />
          <Accordion
            defaultValue={defaultValue}
            headingLevel={3}
            indicator="plus"
            items={items.map((item) => ({
              id: item.id,
              summary: item.question,
              content: item.answer,
            }))}
          />
        </div>
        {aside && (
          <div className="min-w-0 self-start @4xl:sticky @4xl:top-(--w-layout-scroll-padding)">
            {aside}
          </div>
        )}
      </div>
    </section>
  );
}
