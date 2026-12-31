'use client';

import { X } from 'lucide-react';
import { type ReactNode, useEffect, useId, useRef } from 'react';
import { Heading } from '@/components/atoms/heading/heading';
import { IconButton } from '@/components/atoms/icon-button/icon-button';
import { Text } from '@/components/atoms/text/text';
import { cn } from '@/lib/cn';

export type DialogSize = 'md' | 'sm';

export interface DialogProps {
  /** The buttons at the foot, with the main one last. */
  actions?: ReactNode;
  /** What the dialog holds: a text, a form or a record. */
  children?: ReactNode;
  /** Classes for the box of the dialog. */
  className?: string;
  /** The name of a button with an X in the corner; without it, the dialog needs another way out. */
  closeLabel?: string;
  /** One or two sentences under the title, read with it when the dialog opens. */
  description?: ReactNode;
  /** Draws the open dialog in its place instead of over the page, to show it in the documentation. */
  inline?: boolean;
  /** Called on Escape, on a click outside and with the X: the product closes the dialog. */
  onClose: () => void;
  /** Whether the dialog shows. */
  open: boolean;
  /** 576 px wide, or 384 px for one short column such as a password. */
  size?: DialogSize;
  /** What the dialog is about; it is also its name. */
  title: ReactNode;
}

const sizeClasses: Record<DialogSize, string> = {
  md: 'w-[min(36rem,calc(100vw-2rem))] p-6',
  sm: 'w-fit min-w-[min(var(--w-layout-panel-narrow),calc(100vw-2rem))] p-8',
};

/** True when the pointer is outside the box: the dialog is the target, and not what it holds. */
function isOutside(dialog: HTMLDialogElement, event: MouseEvent) {
  if (event.target !== dialog) return false;
  const box = dialog.getBoundingClientRect();
  return (
    event.clientX < box.left ||
    event.clientX > box.right ||
    event.clientY < box.top ||
    event.clientY > box.bottom
  );
}

/**
 * A native modal dialog: the browser keeps the focus inside and gives it back on closing. A press
 * that starts inside, such as selecting a text, and ends outside does not close it.
 */
export function Dialog({
  actions,
  children,
  className,
  closeLabel,
  description,
  inline = false,
  onClose,
  open,
  size = 'md',
  title,
}: DialogProps) {
  const ref = useRef<HTMLDialogElement>(null);
  const close = useRef(onClose);
  const titleId = useId();
  const descriptionId = useId();
  useEffect(() => {
    close.current = onClose;
  }, [onClose]);

  // A shortcut for the pointer alone, so it is not a handler of the element: Escape does the same.
  useEffect(() => {
    const dialog = ref.current!;
    let pressedOutside = false;
    const press = (event: MouseEvent) => {
      pressedOutside = isOutside(dialog, event);
    };
    const release = (event: MouseEvent) => {
      const closes = pressedOutside && isOutside(dialog, event);
      pressedOutside = false;
      if (closes) close.current();
    };
    dialog.addEventListener('mousedown', press);
    dialog.addEventListener('click', release);
    return () => {
      dialog.removeEventListener('mousedown', press);
      dialog.removeEventListener('click', release);
    };
  }, []);

  useEffect(() => {
    const dialog = ref.current!;
    if (inline) return;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [inline, open]);

  return (
    <dialog
      ref={ref}
      open={inline ? open : undefined}
      aria-describedby={description ? descriptionId : undefined}
      aria-labelledby={titleId}
      data-dialog={size}
      className={cn(
        'm-auto max-w-[calc(100vw-2rem)] overflow-x-clip border border-border bg-surface wrap-anywhere text-fg',
        // A long text of a button wraps instead of pushing the dialog sideways.
        '[&_[data-button]]:h-auto [&_[data-button]]:min-h-touch [&_[data-button]]:max-w-full [&_[data-button]]:py-2 [&_[data-button]]:whitespace-normal',
        inline
          ? 'relative inset-auto'
          : [
              // It fades both ways, so one dialog in the place of another does not flash the page.
              'translate-y-(--w-offset-xs) scale-[0.98] opacity-0 transition-[opacity,translate,scale,display,overlay] transition-discrete duration-(--w-duration-moderate) ease-standard',
              'open:translate-y-0 open:scale-100 open:opacity-100 starting:open:translate-y-(--w-offset-xs) starting:open:scale-[0.98] starting:open:opacity-0',
              'backdrop:bg-transparent backdrop:transition-[background-color,display,overlay] backdrop:transition-discrete backdrop:duration-(--w-duration-moderate) backdrop:ease-standard open:backdrop:bg-scrim starting:open:backdrop:bg-transparent',
            ].join(' '),
        sizeClasses[size],
        inline && 'w-full max-w-lg min-w-0',
        className,
      )}
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
    >
      <div data-dialog-header="" className="flex items-start justify-between gap-4">
        <Heading level={2} id={titleId} className="min-w-0">
          {title}
        </Heading>
        {closeLabel && (
          <IconButton
            aria-label={closeLabel}
            className="-me-3 -mt-2"
            icon={X}
            onClick={() => onClose()}
          />
        )}
      </div>
      {description && (
        <Text id={descriptionId} tone="secondary" className="mt-2">
          {description}
        </Text>
      )}
      {children}
      {actions && (
        // Wrapped the other way round, so a main button that does not fit takes the first line.
        <div data-dialog-actions="" className="mt-6 flex flex-wrap-reverse justify-end gap-2">
          {actions}
        </div>
      )}
    </dialog>
  );
}
