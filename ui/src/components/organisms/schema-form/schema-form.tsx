'use client';

import { useId, type SubmitEvent, type FormHTMLAttributes, type ReactNode, type Ref } from 'react';
import { Checkbox } from '@/components/atoms/checkbox';
import { ErrorText } from '@/components/atoms/error-text';
import { HelperText } from '@/components/atoms/helper-text';
import { Input } from '@/components/atoms/input';
import { Label } from '@/components/atoms/label';
import { Radio } from '@/components/atoms/radio';
import { Textarea } from '@/components/atoms/textarea';
import { Select, type SelectOption } from '@/components/atoms/select';
import { DateInput, type DateInputLabels } from '@/components/molecules/date-input/date-input';
import { Field, type FieldControlProps } from '@/components/molecules/field/field';
import { MoneyInput } from '@/components/molecules/money-input/money-input';
import { TagInput } from '@/components/molecules/tag-input/tag-input';
import { TimeInput, type TimeInputLabels } from '@/components/molecules/time-input';
import { Form } from '@/components/organisms/form/form';
import { cn } from '@/lib/cn';
import { describedBy } from '@/lib/disabled';

export type SchemaValue = string | number | boolean | readonly string[] | undefined;
export type SchemaValues = Record<string, SchemaValue>;

interface BaseField {
  name: string;
  label: string;
  helper?: ReactNode;
  placeholder?: string;
  required?: boolean;
  /** Spans both columns in a two-column form. */
  wide?: boolean;
}

export type SchemaField = BaseField &
  (
    | { kind: 'text' | 'email' | 'tel' | 'url' | 'number'; maxLength?: number }
    | { kind: 'textarea'; rows?: number; maxLength?: number }
    | { kind: 'select'; options: SelectOption[]; emptyText: string }
    | { kind: 'checkbox'; text: ReactNode }
    | { kind: 'date'; locale: string; labels: DateInputLabels }
    | {
        /** A day and a time of day in one value, `YYYY-MM-DDTHH:MM`, with no time zone in it. */
        kind: 'datetime';
        locale: string;
        labels: DateInputLabels;
        timeLabels: TimeInputLabels;
        /** The time a newly chosen day takes, `HH:MM`. */
        defaultTime?: string;
        /** States the time zone of the value ("Colombia time"), which the value does not carry. */
        helper: ReactNode;
      }
    | {
        /** A time of day, `HH:MM` in 24 hours. */
        kind: 'time';
        locale: string;
        timeLabels: TimeInputLabels;
        /** States the time zone of the value ("Colombia time"), which the value does not carry. */
        helper: ReactNode;
      }
    | {
        /** One of a few options, all in view; from about six on, use `select`. */
        kind: 'radio';
        options: readonly SelectOption[];
        /** Puts the options on one row, which wraps, instead of one below the other. */
        inline?: boolean;
      }
    | { kind: 'money'; currency: string; locale: string }
    | {
        kind: 'tags';
        max?: number;
        limitText?: string;
        removeLabel: (tag: string) => string;
        suggestions?: readonly string[];
      }
  );

export interface SchemaFormProps extends Omit<
  FormHTMLAttributes<HTMLFormElement>,
  'children' | 'onChange' | 'onSubmit' | 'title'
> {
  /** The fields, in order; `kind` picks the control of each one. */
  fields: readonly SchemaField[];
  /** The value of every field by name. */
  values: SchemaValues;
  /** Called with all the values when one changes. */
  onChange: (values: SchemaValues) => void;
  /** Called with all the values when the form is sent; validate them here. */
  onSubmit: (values: SchemaValues) => void;
  /** Error per field name. */
  errors?: Partial<Record<string, ReactNode>>;
  /** The text of the submit button, a verb ("Save prospect"). */
  submitLabel: string;
  /** The values are being saved: the submit button spins and does nothing. */
  pending?: boolean;
  /** Why the submit button waits ("Saving"). */
  pendingLabel?: string;
  /** Marks fields that are not required ("Optional"). */
  optionalText?: string;
  /** The heading of the form. */
  title?: string;
  /** One line under the title. */
  description?: ReactNode;
  /** A ghost cancel button. */
  cancel?: ReactNode;
  /** Two columns from 640px; a field with `wide` spans both. */
  columns?: 1 | 2;
  /** Extra classes for layout; never a colour or a size. */
  className?: string;
  /** The form element. */
  ref?: Ref<HTMLFormElement>;
}

/**
 * A form built from field specs: each kind maps to its library control with label, helper and error
 * wired. Values are controlled, so the product validates and saves as it needs.
 */
export function SchemaForm({
  fields,
  values,
  onChange,
  onSubmit,
  errors = {},
  submitLabel,
  pending,
  pendingLabel,
  optionalText,
  title,
  description,
  cancel,
  columns = 1,
  className,
  ...props
}: SchemaFormProps) {
  const set = (name: string, value: SchemaValue) => onChange({ ...values, [name]: value });

  function submit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    onSubmit(values);
  }

  function control(field: SchemaField) {
    const value = values[field.name];
    switch (field.kind) {
      case 'textarea':
        return (props: object) => (
          <Textarea
            {...props}
            name={field.name}
            rows={field.rows}
            maxLength={field.maxLength}
            value={typeof value === 'string' ? value : ''}
            onChange={(event) => set(field.name, event.target.value)}
          />
        );
      case 'select':
        return (props: FieldControlProps) => (
          <Select
            {...props}
            name={field.name}
            options={field.options}
            emptyText={field.emptyText}
            value={typeof value === 'string' ? value : undefined}
            onValueChange={(next) => set(field.name, next)}
          />
        );
      case 'date':
        return (props: FieldControlProps) => (
          <DateInput
            {...props}
            name={field.name}
            locale={field.locale}
            labels={field.labels}
            value={typeof value === 'string' ? value : undefined}
            onValueChange={(next) => set(field.name, next)}
          />
        );
      case 'datetime':
        return (props: FieldControlProps) => (
          <DateInput
            {...props}
            time
            aria-label={field.label}
            defaultTime={field.defaultTime}
            name={field.name}
            locale={field.locale}
            labels={field.labels}
            timeLabels={field.timeLabels}
            value={typeof value === 'string' ? value : ''}
            onValueChange={(next) => set(field.name, next)}
          />
        );
      case 'time':
        return (props: FieldControlProps) => (
          <TimeInput
            id={props.id}
            aria-describedby={props['aria-describedby']}
            invalid={props.invalid}
            required={props.required}
            aria-label={field.label}
            name={field.name}
            locale={field.locale}
            labels={field.timeLabels}
            value={typeof value === 'string' ? value : ''}
            onValueChange={(next) => set(field.name, next)}
          />
        );
      case 'money':
        return (props: object) => (
          <MoneyInput
            {...props}
            name={field.name}
            currency={field.currency}
            locale={field.locale}
            value={typeof value === 'number' ? value : undefined}
            onValueChange={(next) => set(field.name, next)}
          />
        );
      case 'tags':
        return (props: { id: string; invalid?: boolean; 'aria-describedby'?: string }) => (
          <TagInput
            {...props}
            max={field.max}
            limitText={field.limitText}
            removeLabel={field.removeLabel}
            suggestions={field.suggestions}
            value={Array.isArray(value) ? value : []}
            onValueChange={(next) => set(field.name, next)}
          />
        );
      case 'checkbox':
      case 'radio':
        return null;
      default:
        return (props: object) => (
          <Input
            {...props}
            type={field.kind}
            name={field.name}
            maxLength={field.maxLength}
            value={typeof value === 'number' || typeof value === 'string' ? value : ''}
            onChange={(event) =>
              set(
                field.name,
                field.kind === 'number'
                  ? event.target.value === ''
                    ? undefined
                    : Number(event.target.value)
                  : event.target.value,
              )
            }
          />
        );
    }
  }

  return (
    <Form
      {...props}
      title={title}
      description={description}
      submitLabel={submitLabel}
      pending={pending}
      pendingLabel={pendingLabel}
      cancel={cancel}
      onSubmit={submit}
      className={className}
    >
      <div
        className={cn(
          'grid grid-cols-[minmax(0,1fr)] gap-(--w-gap-md)',
          columns === 2 && 'sm:grid-cols-2',
        )}
      >
        {fields.map((field) => {
          const wide = cn(field.wide && 'sm:col-span-full');
          if (field.kind === 'checkbox') {
            return (
              <div key={field.name} className={cn('grid gap-(--w-gap-xs)', wide)}>
                <Checkbox
                  name={field.name}
                  checked={values[field.name] === true}
                  required={field.required}
                  invalid={errors[field.name] ? true : undefined}
                  onChange={(event) => set(field.name, event.target.checked)}
                >
                  {field.text}
                </Checkbox>
              </div>
            );
          }
          if (field.kind === 'radio') {
            return (
              <RadioGroup
                key={field.name}
                className={wide || undefined}
                error={errors[field.name]}
                field={field}
                onValueChange={(next) => set(field.name, next)}
                optionalText={optionalText}
                value={values[field.name]}
              />
            );
          }
          const render = control(field)!;
          return (
            <Field
              key={field.name}
              label={field.label}
              helper={field.helper}
              error={errors[field.name]}
              required={field.required}
              placeholder={field.placeholder}
              optionalText={field.required ? undefined : optionalText}
              className={wide || undefined}
            >
              {render}
            </Field>
          );
        })}
      </div>
    </Form>
  );
}

/** Label, radios, helper and error of one question, read as one group. */
function RadioGroup({
  className,
  error,
  field,
  onValueChange,
  optionalText,
  value,
}: {
  className?: string;
  error?: ReactNode;
  field: Extract<SchemaField, { kind: 'radio' }>;
  onValueChange: (value: string) => void;
  optionalText?: string;
  value: SchemaValue;
}) {
  const id = useId();
  return (
    <div
      aria-describedby={describedBy(
        field.helper ? `${id}-helper` : undefined,
        error ? `${id}-error` : undefined,
      )}
      aria-invalid={error ? true : undefined}
      aria-labelledby={`${id}-label`}
      aria-required={field.required || undefined}
      className={cn('grid gap-(--w-gap-xs)', className)}
      role="radiogroup"
    >
      <Label
        id={`${id}-label`}
        optionalText={field.required ? undefined : optionalText}
        required={field.required}
      >
        {field.label}
      </Label>
      <div className={cn('flex gap-x-(--w-gap-lg)', field.inline ? 'flex-wrap' : 'flex-col')}>
        {field.options.map(({ value: option, label, ...state }) => (
          <Radio
            key={option}
            {...state}
            checked={value === option}
            name={field.name}
            onChange={() => onValueChange(option)}
            required={field.required}
            value={option}
          >
            {label}
          </Radio>
        ))}
      </div>
      {field.helper && <HelperText id={`${id}-helper`}>{field.helper}</HelperText>}
      {error && <ErrorText id={`${id}-error`}>{error}</ErrorText>}
    </div>
  );
}
