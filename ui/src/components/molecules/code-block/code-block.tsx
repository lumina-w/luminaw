'use client';

import { Check, Copy } from 'lucide-react';
import { type ComponentProps, useEffect, useState } from 'react';
import { IconButton } from '@/components/atoms/icon-button/icon-button';
import { cn } from '@/lib/cn';
import { timing } from '@/tokens/timing';

export interface CodeBlockProps extends Omit<ComponentProps<'figure'>, 'children'> {
  /** The code, as text. */
  children: string;
  /** The language or the name of the file, over the code. */
  label?: string;
  /** Shows the button that copies the code. */
  copyable?: boolean;
  /** The name of that button. */
  copyLabel?: string;
  /** The name of that button for two seconds once copied. */
  copiedLabel?: string;
}

/** Several lines of code on a dark surface in both themes, with a button that copies them. */
export function CodeBlock({
  children,
  label,
  copyable = true,
  copyLabel = 'Copy code',
  copiedLabel = 'Copied',
  className,
  ...props
}: CodeBlockProps) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const timer = window.setTimeout(() => setCopied(false), timing.copiedDwell);
    return () => window.clearTimeout(timer);
  }, [copied]);

  async function copy() {
    try {
      await navigator.clipboard.writeText(children);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  }

  return (
    <figure
      data-code-block=""
      data-surface="dark"
      className={cn(
        'm-0 w-full max-w-3xl min-w-0 overflow-hidden rounded-(--w-radius-compact) border border-border-strong bg-(--w-color-bg-code) text-(--w-color-text-code)',
        className,
      )}
      {...props}
    >
      {(label || copyable) && (
        <figcaption className="flex items-center justify-between gap-3 border-b border-border p-1 ps-4">
          <span className="min-w-0 font-mono text-(length:--w-font-label-sm-size) tracking-[0.06em] wrap-anywhere">
            {label}
          </span>
          {copyable && (
            <IconButton
              icon={copied ? Check : Copy}
              aria-label={copied ? copiedLabel : copyLabel}
              onClick={copy}
              variant="secondary"
            />
          )}
        </figcaption>
      )}
      <pre className="m-0 px-6 py-5 font-mono text-code whitespace-pre-wrap wrap-anywhere">
        <code>{children}</code>
      </pre>
    </figure>
  );
}
