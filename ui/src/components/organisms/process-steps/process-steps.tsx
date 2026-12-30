import type { ReactNode } from 'react';
import { IndexNumber } from '@/components/atoms/index-number';
import { Heading } from '@/components/atoms/heading';
import { Text } from '@/components/atoms/text';
import { SectionHeader } from '@/components/molecules/section-header/section-header';
import { cn } from '@/lib/cn';

export interface ProcessStep {
  id: string;
  title: ReactNode;
  description?: ReactNode;
  /** "Week 1", "2 days". */
  duration?: ReactNode;
}

export interface ProcessStepsProps {
  steps: readonly ProcessStep[];
  title?: ReactNode;
  eyebrow?: ReactNode;
  intro?: ReactNode;
  index?: number;
  className?: string;
}

/** How the work goes, in numbered steps: a row from `lg`, a column below it. */
export function ProcessSteps({
  steps,
  title,
  eyebrow,
  intro,
  index,
  className,
}: ProcessStepsProps) {
  return (
    <section className={cn('w-process-steps', className)}>
      {title != null ? (
        <SectionHeader title={title} label={eyebrow} intro={intro} index={index} />
      ) : undefined}
      <ol className="w-process-steps__list">
        {steps.map((step, position) => (
          <li key={step.id} className="w-process-steps__step">
            <IndexNumber value={position + 1} />
            <Heading level={title != null ? 3 : 2} variant="heading-sm">
              {step.title}
            </Heading>
            {step.duration != null ? (
              <Text asChild variant="meta" tone="secondary">
                <div>{step.duration}</div>
              </Text>
            ) : undefined}
            {step.description != null ? (
              <Text asChild tone="secondary">
                <div>{step.description}</div>
              </Text>
            ) : undefined}
          </li>
        ))}
      </ol>
    </section>
  );
}
