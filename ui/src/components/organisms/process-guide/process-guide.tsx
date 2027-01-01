'use client';

import { Circle, CircleCheck, CircleDot, CircleMinus } from 'lucide-react';
import type { HTMLAttributes, ReactNode, Ref } from 'react';
import { Checkbox } from '@/components/atoms/checkbox';
import { Icon } from '@/components/atoms/icon';
import { ProgressBar } from '@/components/atoms/progress-bar/progress-bar';
import { Select } from '@/components/atoms/select';
import { Heading } from '@/components/atoms/heading';
import { Text } from '@/components/atoms/text';
import { Link } from '@/components/atoms/link';
import { VisuallyHidden } from '@/components/atoms/visually-hidden/visually-hidden';
import { Disclosure } from '@/components/molecules/disclosure/disclosure';
import { cn } from '@/lib/cn';

export type ProcessGuideStatus = 'pending' | 'in_progress' | 'done' | 'skipped';

/** What a step produced or needs: a document, a page, a recording. */
export interface ProcessGuideStepLink {
  href: string;
  label: ReactNode;
  /** Opens the link in a new tab and says so, such as "(opens in a new tab)". */
  externalLabel?: string;
}

export interface ProcessGuideStep {
  id: string;
  title: ReactNode;
  /** Name of the step as plain text, for its checkbox or status list ("Send the proposal"). */
  name: string;
  /** How to do it: instructions, links, templates. */
  content?: ReactNode;
  /** Who does it or how long it takes. */
  meta?: ReactNode;
  /** Short for `status: 'done'`; `status` wins when both are set. */
  done?: boolean;
  /** Where the step is; without it, `done` decides between done and pending. */
  status?: ProcessGuideStatus;
  /** The link of the step, under its title. */
  link?: ProcessGuideStepLink;
  /** Buttons of the step, under its title ("Add link", "Notes"). */
  actions?: ReactNode;
}

export interface ProcessGuideProps extends Omit<
  HTMLAttributes<HTMLElement>,
  'children' | 'onToggle' | 'title'
> {
  /** The name of the process; left out when the card or the page around it says it. */
  title?: ReactNode;
  /** One line under the title: what the process takes you to. */
  description?: ReactNode;
  /** The steps, in order. */
  steps: readonly ProcessGuideStep[];
  /** Marks a step done or pending; without it and `onStatusChange` the steps are read-only. */
  onToggle?: (stepId: string, done: boolean) => void;
  /**
   * Called with the new status of a step. With `statusLabels` each step has a list of the four
   * statuses; without them, a checkbox that moves between `done` and `pending`.
   */
  onStatusChange?: (stepId: string, status: ProcessGuideStatus) => void;
  /** The four statuses in the language of the product; they turn the checkboxes into statuses. */
  statusLabels?: Record<ProcessGuideStatus, string>;
  /**
   * The progress in words from the done steps and all of them ("3 of 7 done"). Without it there is
   * no progress; with no handler or `statusLabels` either, the steps are instructions to read.
   */
  progressLabel?: (done: number, total: number) => string;
  /** Why the checkboxes are read-only, when nothing can change them. */
  readOnlyReason?: string;
  /** Extra classes for layout; never a colour or a size. */
  className?: string;
  /** The root element. */
  ref?: Ref<HTMLElement>;
}

const statuses = ['pending', 'in_progress', 'done', 'skipped'] as const;
const marks = {
  pending: { icon: Circle, className: 'text-fg-muted' },
  in_progress: { icon: CircleDot, className: 'text-info' },
  done: { icon: CircleCheck, className: 'text-success' },
  skipped: { icon: CircleMinus, className: 'text-fg-muted' },
};

const statusOf = (step: ProcessGuideStep): ProcessGuideStatus =>
  step.status ?? (step.done === true ? 'done' : 'pending');

const titleClasses = 'font-display text-heading-sm tracking-normal';

/** A process as a checklist of steps, each with its instructions and the progress on top. */
export function ProcessGuide({
  title,
  description,
  steps,
  onToggle,
  onStatusChange,
  statusLabels,
  progressLabel,
  readOnlyReason,
  className,
  ...props
}: ProcessGuideProps) {
  const done = steps.filter((step) => statusOf(step) === 'done').length;
  const label = progressLabel?.(done, steps.length);
  // A guide that only toggles keeps its checkboxes even when it knows the names of the statuses.
  const labels = onToggle && !onStatusChange ? undefined : statusLabels;
  const instructions = !progressLabel && !onToggle && !onStatusChange && !labels;
  const titleStyle = instructions ? 'font-body text-body-sm' : titleClasses;
  const toggle = (stepId: string, checked: boolean) => {
    onToggle?.(stepId, checked);
    onStatusChange?.(stepId, checked ? 'done' : 'pending');
  };

  return (
    <section {...props} className={cn('@container grid min-w-0 gap-(--w-gap-xl)', className)}>
      {(title != null || description != null || label != null) && (
        <header className="grid gap-(--w-gap-md) *:m-0">
          {title != null ? (
            <Heading level={2} variant="heading-md">
              {title}
            </Heading>
          ) : undefined}
          {description != null ? (
            <Text asChild tone="secondary">
              <div>{description}</div>
            </Text>
          ) : undefined}
          {label != null ? (
            <div className="grid gap-(--w-gap-xs)">
              <Text asChild variant="caption" tone="secondary">
                <span>{label}</span>
              </Text>
              <ProgressBar
                value={steps.length === 0 ? 0 : (done / steps.length) * 100}
                label={label}
              />
            </div>
          ) : undefined}
        </header>
      )}
      <ol className="m-0 grid list-none p-0">
        {steps.map((step, position) => {
          const status = statusOf(step);
          return (
            <li
              key={step.id}
              aria-current={status === 'in_progress' ? 'step' : undefined}
              className={cn(
                'grid items-start gap-(--w-gap-md) border-b border-border first:border-t',
                !instructions && 'grid-cols-[auto_minmax(0,1fr)]',
                labels && '@lg:grid-cols-[auto_minmax(0,1fr)_auto]',
              )}
              data-status={instructions ? undefined : status}
            >
              {instructions ? undefined : labels ? (
                <span className="py-(--w-inset-lg)">
                  <Icon className={marks[status].className} icon={marks[status].icon} />
                </span>
              ) : (
                <Checkbox
                  className="h-[calc(var(--w-inset-lg)*2+var(--w-font-heading-sm-size)*var(--w-font-heading-sm-line-height))] min-h-touch"
                  checked={status === 'done'}
                  disabled={onToggle == null && onStatusChange == null}
                  disabledReason={readOnlyReason ?? ''}
                  onChange={(event) => toggle(step.id, event.target.checked)}
                >
                  <VisuallyHidden>{step.name}</VisuallyHidden>
                </Checkbox>
              )}
              <div className="min-w-0">
                {step.content != null ? (
                  <Disclosure
                    className="border-y-0"
                    summary={
                      <span
                        className={cn(
                          titleStyle,
                          status === 'done' ? 'text-fg-muted line-through' : 'text-fg',
                        )}
                      >
                        <span className="text-fg-muted tabular-nums">{position + 1}.</span>{' '}
                        {step.title}
                      </span>
                    }
                    meta={step.meta}
                  >
                    {step.content}
                  </Disclosure>
                ) : (
                  <div className="flex min-h-touch flex-wrap items-center justify-between gap-x-(--w-gap-md) gap-y-(--w-gap-3xs) py-(--w-inset-lg)">
                    <span
                      className={cn(
                        titleStyle,
                        status === 'done' ? 'text-fg-muted line-through' : 'text-fg',
                      )}
                    >
                      <span className="text-fg-muted tabular-nums">{position + 1}.</span>{' '}
                      {step.title}
                    </span>
                    {step.meta != null ? (
                      <Text asChild variant="caption" tone="secondary">
                        <span>{step.meta}</span>
                      </Text>
                    ) : undefined}
                  </div>
                )}
                {(step.link || step.actions) && (
                  <div className="flex flex-wrap items-center gap-x-(--w-gap-lg) gap-y-(--w-gap-xs) pb-(--w-inset-lg)">
                    {step.link && (
                      <Link
                        externalLabel={step.link.externalLabel}
                        href={step.link.href}
                        variant="standalone"
                      >
                        {step.link.label}
                      </Link>
                    )}
                    {step.actions}
                  </div>
                )}
              </div>
              {labels && (
                <div className="col-start-2 pb-(--w-inset-lg) @lg:col-start-3 @lg:py-(--w-inset-xs)">
                  {onStatusChange ? (
                    <Select
                      aria-label={step.name}
                      emptyText=""
                      onValueChange={(next) => onStatusChange(step.id, next as ProcessGuideStatus)}
                      options={statuses.map((value) => ({ value, label: labels[value] }))}
                      value={status}
                    />
                  ) : (
                    <Text asChild variant="caption" tone="secondary">
                      <span className="flex min-h-touch items-center">{labels[status]}</span>
                    </Text>
                  )}
                </div>
              )}
            </li>
          );
        })}
      </ol>
    </section>
  );
}
