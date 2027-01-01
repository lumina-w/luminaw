'use client';

import { Mail } from 'lucide-react';
import { type ComponentProps, type SubmitEvent, type ReactNode, useState } from 'react';
import { Button } from '@/components/atoms/button/button';
import { Heading } from '@/components/atoms/heading/heading';
import { Input } from '@/components/atoms/input/input';
import { Text } from '@/components/atoms/text/text';
import { Field } from '@/components/molecules/field/field';
import { Notice } from '@/components/molecules/notice/notice';
import { cn } from '@/lib/cn';

export type NewsletterStatus = 'idle' | 'pending' | 'success' | 'error';

export interface NewsletterLabels {
  /** What the person gets and how often. */
  description?: ReactNode;
  /** The label of the field. */
  email: string;
  /** Shown when the text is not an email. */
  invalidEmail: string;
  /** What the button says while it sends. */
  pending: string;
  /** An example of an email. */
  placeholder: string;
  /** The text of the button. */
  submit: string;
  /** Shown in place of the form when it is done. */
  success: ReactNode;
  /** The title of the block. */
  title: ReactNode;
}

export interface NewsletterProps extends Omit<ComponentProps<'section'>, 'children' | 'onSubmit'> {
  /** Why it failed, with `status="error"`. */
  error?: ReactNode;
  /** Every text of the block. */
  labels: NewsletterLabels;
  /** What you do with the email, under the field. */
  note?: ReactNode;
  /** Called with a valid email. */
  onSubmit: (email: string) => void;
  /** Where the request is. */
  status?: NewsletterStatus;
}

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/** Signing up for news with an email: a title, one field and a button. */
export function Newsletter({
  className,
  error,
  labels,
  note,
  onSubmit,
  status = 'idle',
  ...props
}: NewsletterProps) {
  const [email, setEmail] = useState('');
  const [invalid, setInvalid] = useState(false);

  const submit = (event: SubmitEvent) => {
    event.preventDefault();
    const value = email.trim();
    const valid = emailPattern.test(value);
    setInvalid(!valid);
    if (valid) onSubmit(value);
  };

  return (
    <section
      data-newsletter={status}
      className={cn(
        '@container min-w-0 rounded-(--w-radius-surface) bg-subtle p-(--w-inset-2xl)',
        className,
      )}
      {...props}
    >
      <div className="grid gap-(--w-gap-xl) @3xl:grid-cols-2 @3xl:items-center @3xl:gap-(--w-gap-4xl) @3xl:p-(--w-inset-2xl)">
        <div className="grid gap-(--w-gap-xs)">
          <Heading level={2} variant="heading-md">
            {labels.title}
          </Heading>
          {labels.description && (
            <Text asChild tone="secondary">
              <div>{labels.description}</div>
            </Text>
          )}
        </div>
        {status === 'success' ? (
          <Notice tone="success">{labels.success}</Notice>
        ) : (
          // The three rows of the field are the ones of the form, so the button lines up with it.
          <form
            className="grid min-w-0 items-start gap-(--w-gap-md) @md:grid-cols-[minmax(0,1fr)_auto] @md:gap-y-(--w-gap-xs) @md:[&>[data-form-field]]:row-span-3 @md:[&>[data-form-field]]:grid-rows-subgrid @md:[&>[data-notice]]:col-span-full"
            noValidate
            onSubmit={submit}
          >
            <Field
              error={invalid ? labels.invalidEmail : undefined}
              helper={note}
              label={labels.email}
              placeholder={labels.placeholder}
              required
            >
              {(control) => (
                <Input
                  {...control}
                  autoComplete="email"
                  onChange={(event) => setEmail(event.target.value)}
                  type="email"
                  value={email}
                />
              )}
            </Field>
            <Button
              className="justify-self-start @md:col-start-2 @md:row-start-2"
              icon={Mail}
              loading={status === 'pending'}
              loadingReason={labels.pending}
              size="lg"
              type="submit"
            >
              {labels.submit}
            </Button>
            {status === 'error' && error && <Notice tone="danger">{error}</Notice>}
          </form>
        )}
      </div>
    </section>
  );
}
