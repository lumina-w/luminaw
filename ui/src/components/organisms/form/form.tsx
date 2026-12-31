import { ArrowRight, type LucideIcon } from 'lucide-react';
import type { ComponentProps, ReactNode } from 'react';
import { Button } from '@/components/atoms/button/button';
import { Heading } from '@/components/atoms/heading/heading';
import { Text } from '@/components/atoms/text/text';
import { cn } from '@/lib/cn';

export interface FormProps extends Omit<ComponentProps<'form'>, 'title'> {
  /** The way out, usually a ghost Button, before the one that sends. */
  cancel?: ReactNode;
  /** The fields, in order. */
  children: ReactNode;
  /** What the form is for. */
  description?: ReactNode;
  /** The answer is on its way: the button spins and does nothing. */
  pending?: boolean;
  /** Names that state, such as "Saving"; without it the text of the button stays. */
  pendingLabel?: string;
  /** The icon of the button. */
  submitIcon?: LucideIcon;
  /** The text of the button that sends. */
  submitLabel: string;
  /** The title of the form. */
  title?: string;
}

/** Fields with a title, and the buttons that send or leave. */
export function Form({
  cancel,
  children,
  className,
  description,
  pending = false,
  pendingLabel,
  submitIcon = ArrowRight,
  submitLabel,
  title,
  ...props
}: FormProps) {
  return (
    <form className={cn('grid min-w-0 gap-(--w-gap-2xl)', className)} noValidate {...props}>
      {(title || description) && (
        <header className="grid gap-(--w-gap-md)">
          {title && (
            <Heading level={2} variant="heading-md">
              {title}
            </Heading>
          )}
          {description && (
            <Text asChild tone="secondary">
              <div>{description}</div>
            </Text>
          )}
        </header>
      )}
      <div className="grid min-w-0 gap-(--w-gap-md)">{children}</div>
      <div className="flex flex-wrap-reverse items-center justify-end gap-(--w-gap-md)">
        {cancel}
        <Button
          type="submit"
          icon={submitIcon}
          loading={pending}
          loadingReason={pendingLabel ?? submitLabel}
        >
          {submitLabel}
        </Button>
      </div>
    </form>
  );
}
