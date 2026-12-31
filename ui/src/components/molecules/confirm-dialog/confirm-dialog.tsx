'use client';

import { Check, type LucideIcon, Trash2 } from 'lucide-react';
import { Button } from '@/components/atoms/button/button';
import { Dialog, type DialogProps } from '@/components/molecules/dialog/dialog';

export type ConfirmDialogTone = 'danger' | 'default';

export interface ConfirmDialogProps extends Omit<DialogProps, 'actions' | 'closeLabel' | 'size'> {
  /** The text of the button that goes back. */
  cancelLabel: string;
  /** The icon of the button that confirms: a tick, or a bin with `danger`. */
  confirmIcon?: LucideIcon;
  /** The text of the button that confirms: the verb of the title. */
  confirmLabel: string;
  /** Shows a spinner on the button that confirms and ignores more clicks. */
  loading?: boolean;
  /** What is running, in the tooltip of the button; the text of the button without it. */
  loadingReason?: string;
  /** Called when the person confirms. The dialog stays open until the product closes it. */
  onConfirm: () => void;
  /** `danger` for what deletes or cannot be undone. */
  tone?: ConfirmDialogTone;
}

/** Asks before an action that is hard to undo. The product runs it and closes the dialog. */
export function ConfirmDialog({
  cancelLabel,
  children,
  confirmIcon,
  confirmLabel,
  loading = false,
  loadingReason,
  onClose,
  onConfirm,
  tone = 'default',
  ...props
}: ConfirmDialogProps) {
  const danger = tone === 'danger';
  return (
    <Dialog
      {...props}
      onClose={onClose}
      actions={
        <>
          <Button onClick={() => onClose()} variant="ghost">
            {cancelLabel}
          </Button>
          <Button
            icon={confirmIcon ?? (danger ? Trash2 : Check)}
            loading={loading}
            loadingReason={loadingReason ?? confirmLabel}
            onClick={() => onConfirm()}
            variant={danger ? 'danger' : 'primary'}
          >
            {confirmLabel}
          </Button>
        </>
      }
    >
      {children && <div className={props.description ? 'mt-4' : undefined}>{children}</div>}
    </Dialog>
  );
}
