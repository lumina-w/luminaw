import type { ComponentProps, ReactNode } from 'react';
import { IndexNumber } from '@/components/atoms/index-number/index-number';
import { ProgressBar } from '@/components/atoms/progress-bar/progress-bar';
import { Text } from '@/components/atoms/text/text';
import { cn } from '@/lib/cn';

export interface StepperStep {
  /** A stable key; the label is used when it is plain text. */
  id?: string;
  /** The name of the step, one or two words. */
  label: ReactNode;
}

export interface StepperProps extends Omit<ComponentProps<'div'>, 'children'> {
  /** The steps, in order. */
  steps: StepperStep[];
  /** The step on display, from 1; one outside the flow becomes its first or last. */
  current: number;
  /** The name of the progress bar, with the position in words, such as "Step 1 of 2". */
  progressLabel: string;
}

/**
 * Where the person is in a task done in steps, such as signing up: the numbered steps over a
 * progress bar. It only shows the position; the product decides when to move.
 */
export function Stepper({ steps, current, progressLabel, className, ...props }: StepperProps) {
  const position = Math.min(Math.max(current, 1), steps.length);
  return (
    <div className={cn('grid gap-3', className)} {...props}>
      <ol
        className="m-0 grid list-none gap-3 p-0"
        style={{ gridTemplateColumns: `repeat(${steps.length}, minmax(0, 1fr))` }}
      >
        {steps.map((step, index) => {
          const number = index + 1;
          const state = number < position ? 'done' : number === position ? 'current' : 'ahead';
          return (
            <li
              key={step.id ?? (typeof step.label === 'string' ? step.label : number)}
              aria-current={state === 'current' ? 'step' : undefined}
              data-state={state}
              className="flex min-w-0 items-center gap-2"
            >
              <IndexNumber value={number} tone={state === 'ahead' ? 'muted' : 'accent'} />
              <Text
                asChild
                variant="label-md"
                tone={state === 'current' ? 'primary' : 'secondary'}
                className="min-w-0 transition-colors duration-(--w-duration-moderate) ease-standard"
              >
                <span>{step.label}</span>
              </Text>
            </li>
          );
        })}
      </ol>
      <ProgressBar value={(position / steps.length) * 100} label={progressLabel} />
    </div>
  );
}
