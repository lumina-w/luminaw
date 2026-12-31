import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { DateInput } from '@/.';

afterEach(() => vi.useRealTimers());

describe('DateInput', () => {
  const labels = { open: 'Choose date', previousMonth: 'Previous month', nextMonth: 'Next month' };

  it('opens a styled calendar and chooses a day with the keyboard', async () => {
    const onValueChange = vi.fn();
    render(
      <DateInput
        aria-label="Due date"
        defaultValue="2026-12-15"
        labels={labels}
        locale="en-US"
        name="due"
        onValueChange={onValueChange}
      />,
    );
    const trigger = screen.getByRole('combobox', { name: /due date/i });
    expect(trigger).toHaveTextContent('Dec 15, 2026');
    await userEvent.click(trigger);
    expect(screen.getByRole('dialog')).toHaveAttribute('data-open');
    expect(screen.getByText('December 2026')).toBeInTheDocument();
    expect(document.activeElement).toHaveAccessibleName('Tuesday, December 15, 2026');
    await userEvent.keyboard('{ArrowRight}{ArrowDown}{Enter}');
    expect(onValueChange).toHaveBeenCalledWith('2026-12-23');
    expect(trigger).toHaveTextContent('Dec 23, 2026');
    expect(document.querySelector('input[name="due"]')).toHaveValue('2026-12-23');
    expect(document.activeElement).toBe(trigger);
  });

  it('moves by month and never picks a day outside min and max', async () => {
    const onValueChange = vi.fn();
    render(
      <DateInput
        aria-label="Due date"
        defaultValue="2026-12-15"
        labels={labels}
        locale="en-US"
        min="2026-12-10"
        max="2026-12-20"
        onValueChange={onValueChange}
      />,
    );
    await userEvent.click(screen.getByRole('combobox', { name: /due date/i }));
    await userEvent.click(screen.getByRole('button', { name: 'Next month' }));
    expect(screen.getByText('January 2027')).toBeInTheDocument();
    await userEvent.click(screen.getByRole('button', { name: 'Previous month' }));
    const early = screen.getByRole('button', { name: 'Saturday, December 5, 2026' });
    expect(early).toHaveAttribute('aria-disabled', 'true');
    await userEvent.click(early);
    expect(onValueChange).not.toHaveBeenCalled();
    await userEvent.keyboard('{Escape}');
    expect(screen.getByRole('dialog', { hidden: true })).not.toHaveAttribute('data-open');
  });
});
