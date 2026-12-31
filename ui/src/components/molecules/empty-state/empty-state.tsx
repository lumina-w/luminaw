import type { ComponentProps, ReactNode } from 'react';
import { Heading, type HeadingLevel } from '@/components/atoms/heading/heading';
import { Text } from '@/components/atoms/text/text';
import { cn } from '@/lib/cn';

export interface EmptyStateProps extends Omit<ComponentProps<'div'>, 'children' | 'title'> {
  /** The one way out, such as a Button "Add a client". */
  action?: ReactNode;
  /** Why it is empty and what the action does, in one or two sentences. */
  description?: ReactNode;
  /** The level of the heading, from the outline of the page. */
  level?: HeadingLevel;
  /** What is empty, in a few words. */
  title: ReactNode;
}

/** What a list, a screen or a card shows when it has nothing yet. */
export function EmptyState({
  action,
  className,
  description,
  level = 2,
  title,
  ...props
}: EmptyStateProps) {
  return (
    <div className={cn('grid justify-items-start gap-3', className)} {...props}>
      <Heading level={level} variant="heading-sm">
        {title}
      </Heading>
      {description && (
        <Text asChild tone="secondary">
          <div>{description}</div>
        </Text>
      )}
      {action && <div>{action}</div>}
    </div>
  );
}
