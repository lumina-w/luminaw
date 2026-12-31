'use client';

import { type ComponentProps, useCallback, useRef, useState, useSyncExternalStore } from 'react';
import { createPortal } from 'react-dom';
import { Toast, type ToastProps } from '@/components/molecules/toast/toast';
import { cn } from '@/lib/cn';

export type ToastPlacement = 'bottom-end' | 'top-end';

export interface ToastData extends Omit<ToastProps, 'className' | 'closeLabel' | 'onClose'> {
  /** A key unique among the messages. */
  id: string;
}

export interface ToastRegionProps extends Omit<
  ComponentProps<'section'>,
  'aria-label' | 'children'
> {
  /** The name of the button that closes each message. */
  closeLabel: string;
  /** The name of the region, such as "Notifications". */
  label: string;
  /** Called with the key of a message that has left: take it out of the list. */
  onDismiss: (id: string) => void;
  /** The corner of the window. */
  placement?: ToastPlacement;
  /** The messages, from the oldest to the newest. */
  toasts: readonly ToastData[];
}

const placementClasses: Record<ToastPlacement, string> = {
  'bottom-end': 'bottom-(--w-layout-float-offset)',
  'top-end': 'top-(--w-layout-float-offset)',
};

function topModal(): Element | null {
  const open = Array.from(document.querySelectorAll('dialog[open]'));
  return open.reverse().find((dialog) => dialog.matches(':modal')) ?? null;
}

function watchDialogs(onChange: () => void) {
  const observer = new MutationObserver(onChange);
  observer.observe(document.body, {
    attributes: true,
    attributeFilter: ['open'],
    childList: true,
    subtree: true,
  });
  return () => observer.disconnect();
}

/**
 * The corner where the messages show. Render it once in the app. An open modal dialog covers the
 * page and makes it inert, so the region moves into the dialog while there is one.
 */
export function ToastRegion({
  className,
  closeLabel,
  label,
  onDismiss,
  placement = 'bottom-end',
  toasts,
  ...props
}: ToastRegionProps) {
  const host = useSyncExternalStore(watchDialogs, topModal, () => null);
  const region = (
    <section
      aria-label={label}
      aria-live="polite"
      data-toast-region={placement}
      className={cn(
        'fixed end-(--w-layout-float-offset) z-(--w-z-index-toast) grid w-[min(24rem,calc(100vw-var(--w-layout-float-offset)*2))] gap-(--w-layout-float-gap)',
        placementClasses[placement],
        className,
      )}
      {...props}
    >
      {toasts.map(({ id, ...toast }) => (
        <Toast key={id} closeLabel={closeLabel} onClose={() => onDismiss(id)} {...toast} />
      ))}
    </section>
  );
  return host ? createPortal(region, host) : region;
}

/** The list of messages: `show` adds one and gives its key, and `dismiss` takes one out. */
export function useToasts() {
  const [toasts, setToasts] = useState<ToastData[]>([]);
  const count = useRef(0);
  const show = useCallback((toast: Omit<ToastData, 'id'>) => {
    count.current += 1;
    const id = `toast-${count.current}`;
    setToasts((list) => [...list, { ...toast, id }]);
    return id;
  }, []);
  const dismiss = useCallback((id: string) => {
    setToasts((list) => list.filter((toast) => toast.id !== id));
  }, []);
  return { dismiss, show, toasts };
}
