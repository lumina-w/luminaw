import type { ReactNode } from 'react';
import { Dialog, type DialogProps } from '@/components/molecules/dialog/dialog';
import { Row } from '@/components/molecules/row/row';

export interface DetailField {
  /** The name of the fact. */
  label: ReactNode;
  /** The fact. */
  value: ReactNode;
}

export interface DetailDialogProps extends Omit<DialogProps, 'description' | 'size'> {
  /** The facts of the record, in order. */
  fields?: readonly DetailField[];
  /** The state of the record, under the title. */
  status?: ReactNode;
}

/** One record over the page: its state, its facts, what goes with it and what you can do. */
export function DetailDialog({ children, fields, status, ...props }: DetailDialogProps) {
  return (
    <Dialog {...props}>
      {status && <div className="mt-(--w-gap-md)">{status}</div>}
      {fields && fields.length > 0 && (
        <div className="mt-(--w-gap-xs)">
          {fields.map((field, index) => (
            <Row key={index} label={field.label}>
              {field.value}
            </Row>
          ))}
        </div>
      )}
      {children && <div className="mt-(--w-gap-2xl)">{children}</div>}
    </Dialog>
  );
}
