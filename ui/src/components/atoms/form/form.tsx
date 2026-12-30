'use client';

import {
  useEffect,
  useId,
  useRef,
  useState,
  type InputHTMLAttributes,
  type ReactNode,
  type Ref,
  type TextareaHTMLAttributes,
} from 'react';
import { cn } from '@/lib/cn';
import { mergeRefs } from '@/lib/merge-refs';
import { describedBy, type DisabledState } from '@/lib/disabled';
import { DisabledReason } from '@/lib/disabled-reason';
import { Icon } from '@/components/atoms/icon/icon';

/** Tooltip id for a control disabled with a reason, merged into its `aria-describedby`. */
export function useDisabledHint(
  disabled: boolean | undefined,
  reason: string | undefined,
  own: string | undefined,
) {
  const id = useId();
  const hint = disabled && reason ? id : undefined;
  return { hint, describedBy: describedBy(own, hint) };
}

export type InputProps = Omit<InputHTMLAttributes<HTMLInputElement>, 'disabled'> &
  DisabledState & {
    ref?: Ref<HTMLInputElement>;
    /** Error state; also set `aria-describedby` to the ErrorText id. */
    invalid?: boolean;
  };

export function Input({
  invalid,
  className,
  type = 'text',
  disabled,
  disabledReason,
  ...props
}: InputProps) {
  const hint = useDisabledHint(disabled, disabledReason, props['aria-describedby']);
  return (
    <DisabledReason block persistent id={hint.hint} reason={disabledReason}>
      <input
        aria-invalid={invalid || undefined}
        className={cn('w-input', className)}
        disabled={disabled}
        type={type}
        {...props}
        aria-describedby={hint.describedBy}
      />
    </DisabledReason>
  );
}

export type PasswordInputProps = InputProps & {
  /** Accessible name of the reveal button ("Show password"); its pressed state says whether it shows. */
  revealLabel: string;
};

/**
 * Password input with a button that reveals what was typed: an eye to show it, a crossed eye to
 * hide it, cross-faded. Its icon keeps the icon blue, like every icon outside a button.
 */
export function PasswordInput({ revealLabel, className, ...props }: PasswordInputProps) {
  const [visible, setVisible] = useState(false);
  const disabled = props.disabled;
  return (
    <span className={cn('w-password-input', className)}>
      <Input {...props} type={visible ? 'text' : 'password'} />
      <button
        type="button"
        className="w-password-input__toggle"
        aria-label={revealLabel}
        aria-pressed={visible}
        aria-controls={props.id}
        disabled={disabled}
        onClick={() => setVisible((shown) => !shown)}
      >
        {/* Both icons stay mounted so the swap can cross-fade: eye shows, eye-slash hides. */}
        <Icon name="eye" className="w-password-input__icon w-password-input__icon--show" />
        <Icon name="eye-slash" className="w-password-input__icon w-password-input__icon--hide" />
      </button>
    </span>
  );
}

export type TextareaProps = Omit<TextareaHTMLAttributes<HTMLTextAreaElement>, 'disabled'> &
  DisabledState & {
    ref?: Ref<HTMLTextAreaElement>;
    invalid?: boolean;
  };

function resizeTextarea(textarea: HTMLTextAreaElement | null) {
  if (!textarea) return;
  textarea.style.height = 'auto';
  textarea.style.height = `${textarea.scrollHeight}px`;
}

export function Textarea({
  invalid,
  className,
  disabled,
  disabledReason,
  onInput,
  ref,
  ...props
}: TextareaProps) {
  const hint = useDisabledHint(disabled, disabledReason, props['aria-describedby']);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    resizeTextarea(textareaRef.current);
  }, [props.defaultValue, props.value]);

  return (
    <DisabledReason block persistent id={hint.hint} reason={disabledReason}>
      <textarea
        aria-invalid={invalid || undefined}
        className={cn('w-input', 'w-textarea', className)}
        disabled={disabled}
        onInput={(event) => {
          onInput?.(event);
          resizeTextarea(textareaRef.current);
        }}
        ref={mergeRefs(textareaRef, ref)}
        {...props}
        aria-describedby={hint.describedBy}
      />
    </DisabledReason>
  );
}

export type CheckProps = Omit<InputHTMLAttributes<HTMLInputElement>, 'type' | 'disabled'> &
  DisabledState & {
    /** The input, as a form library expects. */
    ref?: Ref<HTMLInputElement>;
    /** Visible text; the whole row is the hit area. */
    children: ReactNode;
    invalid?: boolean;
  };

export function Checkbox({
  children,
  invalid,
  className,
  disabled,
  disabledReason,
  ...props
}: CheckProps) {
  const hint = useDisabledHint(disabled, disabledReason, props['aria-describedby']);
  return (
    <DisabledReason persistent id={hint.hint} reason={disabledReason}>
      <label className={cn('w-check', className)}>
        <input
          aria-invalid={invalid || undefined}
          className="w-check__control"
          disabled={disabled}
          type="checkbox"
          {...props}
          aria-describedby={hint.describedBy}
        />
        <span>{children}</span>
      </label>
    </DisabledReason>
  );
}

export type RadioProps = Omit<CheckProps, 'invalid'>;

/** Radios report errors on their group (fieldset), not one by one. */
export function Radio({ children, className, disabled, disabledReason, ...props }: RadioProps) {
  const hint = useDisabledHint(disabled, disabledReason, props['aria-describedby']);
  return (
    <DisabledReason persistent id={hint.hint} reason={disabledReason}>
      <label className={cn('w-check', className)}>
        <input
          className="w-check__control"
          disabled={disabled}
          type="radio"
          {...props}
          aria-describedby={hint.describedBy}
        />
        <span>{children}</span>
      </label>
    </DisabledReason>
  );
}
