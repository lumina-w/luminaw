import type { ComponentProps, ReactNode } from 'react';
import { cn } from '@/lib/cn';

export interface ProjectBriefItem {
  /** The answer, in one or two sentences. */
  content: ReactNode;
  /** A stable key. */
  id: string;
  /** What the part answers, such as "Problem". */
  label: ReactNode;
}

export interface ProjectBriefProps extends Omit<ComponentProps<'dl'>, 'children'> {
  /** Less space between the parts, for a card. */
  compact?: boolean;
  /** The parts, in the order of the story. */
  items: readonly ProjectBriefItem[];
}

/** A project told in a few named parts, such as its problem and its solution. */
export function ProjectBrief({ className, compact = false, items, ...props }: ProjectBriefProps) {
  return (
    <dl className={cn('m-0 grid', compact ? 'gap-3' : 'gap-4', className)} {...props}>
      {items.map((item) => (
        <div key={item.id}>
          <dt className="text-fg-muted">{item.label}</dt>
          <dd className="m-0">{item.content}</dd>
        </div>
      ))}
    </dl>
  );
}
