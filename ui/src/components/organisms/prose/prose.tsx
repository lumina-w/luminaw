import type { HTMLAttributes, ReactNode } from 'react';
import { cn } from '@/lib/cn';

export interface ProseProps extends HTMLAttributes<HTMLDivElement> {
  /** Rendered markdown or rich text as React elements. Sanitize before converting user HTML. */
  children: ReactNode;
  /** `sm` for comments and previews (smaller type, tighter rhythm). */
  size?: 'sm' | 'md';
}

/**
 * Typography for long-form content: headings, paragraphs, lists, quotes, code, tables, images
 * and rules, styled from tokens. Wide tables scroll inside their own box.
 */
export function Prose({ children, size = 'md', className, ...props }: ProseProps) {
  return (
    <div className={cn('w-prose', size === 'sm' && 'w-prose--sm', className)} {...props}>
      {children}
    </div>
  );
}
