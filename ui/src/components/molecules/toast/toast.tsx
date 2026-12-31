'use client';

import { X } from 'lucide-react';
import { type ReactNode, useCallback, useEffect, useRef, useState } from 'react';
import { IconButton } from '@/components/atoms/icon-button/icon-button';
import { Text } from '@/components/atoms/text/text';
import { cn } from '@/lib/cn';
import { timing } from '@/tokens/timing';

export type ToastTone = 'danger' | 'info' | 'success' | 'warning';

export interface ToastProps {
  /** One line more: what it means or what to do. */
  children?: ReactNode;
  /** Classes for the box, such as its width. */
  className?: string;
  /** The name of the button that closes it. */
  closeLabel: string;
  /** How long it stays, in milliseconds; 0 keeps it. A danger one stays until it is closed. */
  duration?: number;
  /** Called once the message has left the screen. */
  onClose: () => void;
  /** What happened, in a few words: "Link copied". */
  title: ReactNode;
  /** The kind of message, which sets the colour of its bar. */
  tone?: ToastTone;
}

/** The time the exit takes; the product removes the message after it. */
const exitTime = 200;

const toneClasses: Record<ToastTone, string> = {
  danger: 'border-s-danger',
  info: 'border-s-info',
  success: 'border-s-success',
  warning: 'border-s-warning',
};

/** Says what just happened. It leaves on its own, and waits while a person points at it or uses it. */
export function Toast({
  children,
  className,
  closeLabel,
  onClose,
  title,
  tone = 'success',
  duration = tone === 'danger' ? 0 : timing.toastDwell,
}: ToastProps) {
  const [leaving, setLeaving] = useState(false);
  const root = useRef<HTMLDivElement>(null);

  const leave = useCallback(() => {
    setLeaving(true);
    window.setTimeout(onClose, exitTime);
  }, [onClose]);

  useEffect(() => {
    if (duration === 0) return;
    const node = root.current!;
    let timer = window.setTimeout(leave, duration);
    const pause = () => window.clearTimeout(timer);
    const resume = () => {
      window.clearTimeout(timer);
      if (node.matches(':hover') || node.contains(document.activeElement)) return;
      timer = window.setTimeout(leave, duration);
    };
    node.addEventListener('mouseenter', pause);
    node.addEventListener('focusin', pause);
    node.addEventListener('mouseleave', resume);
    node.addEventListener('focusout', resume);
    return () => {
      window.clearTimeout(timer);
      node.removeEventListener('mouseenter', pause);
      node.removeEventListener('focusin', pause);
      node.removeEventListener('mouseleave', resume);
      node.removeEventListener('focusout', resume);
    };
  }, [duration, leave]);

  return (
    <div
      ref={root}
      // A failure interrupts; the rest waits for its turn in the region.
      role={tone === 'danger' ? 'alert' : undefined}
      data-leaving={leaving || undefined}
      data-toast={tone}
      className={cn(
        'flex animate-[w-toast-in_var(--w-duration-moderate)_var(--w-easing-enter)] items-start gap-2 border-s-(length:--w-border-width-bar) bg-surface py-3 ps-4 pe-1 text-fg shadow-overlay transition-[opacity,translate] duration-(--w-duration-base) ease-exit data-leaving:translate-x-(--w-offset-lg) data-leaving:opacity-0',
        toneClasses[tone],
        className,
      )}
    >
      <div className="grid min-w-0 flex-1 gap-1 pt-2.5">
        <Text variant="label-md">{title}</Text>
        {children && (
          <Text asChild variant="caption" tone="secondary">
            <div>{children}</div>
          </Text>
        )}
      </div>
      <IconButton aria-label={closeLabel} icon={X} onClick={leave} />
    </div>
  );
}
