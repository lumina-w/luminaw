import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { createRef } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it, vi } from 'vitest';
import { DateInput } from '@/components/molecules/date-input';

const labels = { open: 'Choose date', previousMonth: 'Previous month', nextMonth: 'Next month' };
const props = { 'aria-label': 'Meeting', labels, locale: 'en-US' };
const timed = { ...props, time: true, timeLabels: { hour: 'Hour', minute: 'Minutes' } } as const;
const trigger = () => screen.getByRole('combobox', { name: 'Meeting' });
const hour = () => screen.getByRole('combobox', { name: 'Meeting, Hour' });

describe('DateInput', () => {
  it('names the field and its calendar (WCAG 1.3.1, 4.1.2)', async () => {
    render(<DateInput {...props} defaultValue="2026-12-15" invalid required />);
    expect(trigger()).toHaveAttribute('aria-expanded', 'false');
    expect(trigger()).toHaveAttribute('aria-invalid', 'true');
    await userEvent.click(trigger());
    expect(trigger()).toHaveAttribute('aria-expanded', 'true');
    expect(screen.getByRole('dialog', { name: 'December 2026' })).toHaveAttribute('data-open');
    expect(screen.getByRole('columnheader', { name: 'Mon' })).toBeInTheDocument();
  });

  it('chooses a day with the keyboard and returns to the field (WCAG 2.1.1, 2.4.3)', async () => {
    const onValueChange = vi.fn();
    render(<DateInput {...props} defaultValue="2026-12-15" onValueChange={onValueChange} />);
    trigger().focus();
    await userEvent.keyboard('{Enter}{ArrowRight}{Enter}');
    expect(onValueChange).toHaveBeenCalledWith('2026-12-16');
    expect(trigger()).toHaveFocus();
  });

  it('says why it is disabled (WCAG 3.3.2)', () => {
    render(<DateInput {...props} disabled disabledReason="Set by the owner" />);
    expect(trigger()).toHaveAccessibleDescription('Set by the owner');
  });

  it('takes ref and native attributes, and renders on the server', () => {
    const ref = createRef<HTMLDivElement>();
    const { rerender } = render(
      <DateInput {...props} className="mt-2" data-testid="date" ref={ref} />,
    );
    expect(screen.getByTestId('date')).toBe(ref.current);
    expect(ref.current).toHaveClass('mt-2');
    rerender(<DateInput {...timed} className="mt-2" data-testid="date" ref={ref} />);
    expect(screen.getByTestId('date')).toBe(ref.current);
    expect(ref.current).toHaveClass('mt-2');
    expect(renderToStaticMarkup(<DateInput {...timed} value="2026-12-15T14:30" />)).toContain(
      'Dec 15, 2026',
    );
  });
});

describe('DateInput with time', () => {
  it('joins the day and the time in one value', async () => {
    const onValueChange = vi.fn();
    const { container } = render(
      <DateInput
        {...timed}
        defaultValue="2026-12-15T14:30"
        name="when"
        onValueChange={onValueChange}
      />,
    );
    expect(trigger()).toHaveTextContent('Dec 15, 2026');
    expect(hour()).toHaveTextContent(/2\sPM/);
    await userEvent.click(trigger());
    await userEvent.keyboard('{ArrowRight}{Enter}');
    expect(onValueChange).toHaveBeenLastCalledWith('2026-12-16T14:30');
    hour().focus();
    await userEvent.keyboard('{Enter}{ArrowDown}{Enter}');
    expect(onValueChange).toHaveBeenLastCalledWith('2026-12-16T15:30');
    const hidden = container.querySelectorAll('input[name="when"]');
    expect(hidden).toHaveLength(1);
    expect(hidden[0]).toHaveValue('2026-12-16T15:30');
  });

  it('keeps a time chosen before the day until there is a day', async () => {
    const onValueChange = vi.fn();
    render(
      <DateInput
        {...timed}
        defaultTime="08:00"
        max="2026-12-31"
        min="2026-12-31"
        onValueChange={onValueChange}
      />,
    );
    hour().focus();
    await userEvent.keyboard('{Enter}{ArrowDown}{Enter}');
    expect(onValueChange).not.toHaveBeenCalled();
    await userEvent.click(trigger());
    await userEvent.keyboard('{Enter}');
    expect(onValueChange).toHaveBeenLastCalledWith('2026-12-31T09:00');
  });
});
