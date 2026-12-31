import type { ComponentProps, ReactNode } from 'react';
import { Heading } from '@/components/atoms/heading/heading';
import { IndexNumber } from '@/components/atoms/index-number/index-number';
import { Text } from '@/components/atoms/text/text';
import { SectionHeader } from '@/components/molecules/section-header/section-header';
import { cn } from '@/lib/cn';

export interface ProcessStep {
  /** What happens in the step. */
  description?: ReactNode;
  /** How long it takes, such as "Week 1". */
  duration?: ReactNode;
  /** A stable key. */
  id: string;
  /** The name of the step. */
  title: ReactNode;
}

export interface ProcessStepsProps extends Omit<ComponentProps<'section'>, 'title' | 'children'> {
  /** A short label over the title. */
  eyebrow?: ReactNode;
  /** The number of the section on the page, from 1. */
  index?: number;
  /** One or two sentences under the title. */
  intro?: ReactNode;
  /** The steps, in order. */
  steps: readonly ProcessStep[];
  /** The title of the section; without it each step takes a level 2 heading. */
  title?: ReactNode;
}

/** How the work goes, in numbered steps: a column on a phone and a row when there is room. */
export function ProcessSteps({
  className,
  eyebrow,
  index,
  intro,
  steps,
  title,
  ...props
}: ProcessStepsProps) {
  return (
    <section className={cn('@container min-w-0', className)} {...props}>
      <div className="grid gap-(--w-gap-3xl)">
        {title && <SectionHeader title={title} label={eyebrow} intro={intro} index={index} />}
        <ol className="m-0 grid list-none gap-x-(--w-gap-2xl) gap-y-(--w-gap-3xl) p-0 @xl:grid-cols-2 @4xl:grid-cols-[repeat(auto-fit,minmax(12rem,1fr))]">
          {steps.map((step, position) => (
            <li
              key={step.id}
              className="grid min-w-0 content-start gap-(--w-gap-xs) border-t-(length:--w-border-width-thick) border-accent pt-(--w-inset-lg)"
            >
              <IndexNumber value={position + 1} />
              <Heading level={title ? 3 : 2} variant="heading-sm">
                {step.title}
              </Heading>
              {step.duration && (
                <Text asChild variant="caption" tone="secondary">
                  <div>{step.duration}</div>
                </Text>
              )}
              {step.description && (
                <Text asChild tone="secondary">
                  <div>{step.description}</div>
                </Text>
              )}
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
