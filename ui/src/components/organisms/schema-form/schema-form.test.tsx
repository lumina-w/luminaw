import { fireEvent, render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { createRef } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it, vi } from 'vitest';
import {
  SchemaForm,
  type SchemaField,
  type SchemaFormProps,
} from '@/components/organisms/schema-form';

const labels = { open: 'Choose date', previousMonth: 'Previous', nextMonth: 'Next' };
const timeLabels = { hour: 'Hour', minute: 'Minutes' };
const direction: SchemaField = {
  name: 'direction',
  label: 'Direction',
  kind: 'radio',
  required: true,
  helper: 'Who wrote.',
  options: [
    { value: 'out', label: 'I wrote' },
    { value: 'in', label: 'They wrote' },
    { value: 'call', label: 'Call', disabled: true, disabledReason: 'Coming soon' },
  ],
};
const when: SchemaField = {
  name: 'when',
  label: 'When',
  kind: 'datetime',
  locale: 'en-US',
  labels,
  timeLabels,
  helper: 'Colombia time',
};
const at: SchemaField = {
  name: 'at',
  label: 'Call at',
  kind: 'time',
  locale: 'en-GB',
  timeLabels,
  helper: 'Colombia time',
};
const props: SchemaFormProps = {
  fields: [direction, when, at],
  values: {},
  onChange: () => {},
  onSubmit: () => {},
  submitLabel: 'Save',
};

describe('SchemaForm', () => {
  it('asks a radio question as one named group (WCAG 1.3.1, 4.1.2)', async () => {
    const onChange = vi.fn();
    render(<SchemaForm {...props} onChange={onChange} values={{ direction: 'out', note: 'x' }} />);
    const group = screen.getByRole('radiogroup', { name: /^Direction/ });
    expect(group).toHaveAttribute('aria-required', 'true');
    expect(group).toHaveAccessibleDescription('Who wrote.');
    expect(within(group).getByRole('radio', { name: 'I wrote' })).toBeChecked();
    expect(within(group).getByRole('radio', { name: 'Call' })).toHaveAttribute(
      'aria-disabled',
      'true',
    );
    await userEvent.click(within(group).getByRole('radio', { name: 'They wrote' }));
    expect(onChange).toHaveBeenCalledWith({ direction: 'in', note: 'x' });
  });

  it('puts inline options on one row', () => {
    const { rerender } = render(<SchemaForm {...props} fields={[direction]} />);
    const row = () => screen.getByRole('radiogroup').querySelector('.flex');
    expect(row()).toHaveClass('flex-col');
    rerender(<SchemaForm {...props} fields={[{ ...direction, inline: true } as SchemaField]} />);
    expect(row()).toHaveClass('flex-wrap');
  });

  it('sets a date with its time, and a time alone, with the keyboard (WCAG 2.1.1)', async () => {
    const onChange = vi.fn();
    render(
      <SchemaForm
        {...props}
        onChange={onChange}
        values={{ when: '2026-12-15T14:30', at: '09:00' }}
      />,
    );
    screen.getByRole('combobox', { name: 'When, Minutes' }).focus();
    await userEvent.keyboard('{Enter}{ArrowDown}{Enter}');
    expect(onChange).toHaveBeenLastCalledWith({ when: '2026-12-15T14:35', at: '09:00' });
    screen.getByRole('combobox', { name: 'Call at, Hour' }).focus();
    await userEvent.keyboard('{Enter}{ArrowDown}{Enter}');
    expect(onChange).toHaveBeenLastCalledWith({ when: '2026-12-15T14:30', at: '10:00' });
  });

  it('states the time zone with each time control (WCAG 3.3.2)', () => {
    render(<SchemaForm {...props} />);
    for (const name of ['When', 'When, Hour', 'Call at, Hour'])
      expect(screen.getByRole('combobox', { name })).toHaveAccessibleDescription('Colombia time');
  });

  it('ties every error to its control (WCAG 3.3.1)', () => {
    const stage: SchemaField = {
      name: 'stage',
      label: 'Stage',
      kind: 'select',
      options: [],
      emptyText: 'None',
    };
    render(
      <SchemaForm
        {...props}
        errors={{ direction: 'Choose one', when: 'Choose a date', stage: 'Choose a stage' }}
        fields={[direction, when, stage]}
      />,
    );
    const group = screen.getByRole('radiogroup');
    expect(group).toHaveAttribute('aria-invalid', 'true');
    expect(group).toHaveAccessibleDescription('Who wrote. Choose one');
    const date = screen.getByRole('combobox', { name: 'When' });
    expect(date).toHaveAttribute('aria-invalid', 'true');
    expect(date).toHaveAccessibleDescription('Colombia time Choose a date');
    expect(screen.getByRole('combobox', { name: 'Stage' })).toHaveAccessibleDescription(
      'Choose a stage',
    );
  });

  it('submits the values it was given', () => {
    const onSubmit = vi.fn();
    render(<SchemaForm {...props} onSubmit={onSubmit} values={{ direction: 'in' }} />);
    fireEvent.click(screen.getByRole('button', { name: 'Save' }));
    expect(onSubmit).toHaveBeenCalledWith({ direction: 'in' });
  });

  it('takes ref and native attributes, and renders on the server', () => {
    const ref = createRef<HTMLFormElement>();
    render(<SchemaForm {...props} className="mt-2" data-testid="form" ref={ref} />);
    expect(screen.getByTestId('form')).toBe(ref.current);
    expect(ref.current).toHaveClass('w-schema-form', 'mt-2');
    expect(renderToStaticMarkup(<SchemaForm {...props} />)).toContain('role="radiogroup"');
  });
});
