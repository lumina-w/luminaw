import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { createRef } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it, vi } from 'vitest';
import { TimeInput, type TimeInputProps } from '@/components/molecules/time-input';

const props: TimeInputProps = {
  'aria-label': 'Meeting time',
  labels: { hour: 'Hour', minute: 'Minutes' },
  locale: 'en-GB',
};
const list = (part: string) => screen.getByRole('combobox', { name: `Meeting time, ${part}` });

describe('TimeInput', () => {
  it('groups two named lists (WCAG 1.3.1, 4.1.2)', () => {
    render(<TimeInput {...props} defaultValue="14:30" invalid required />);
    expect(screen.getByRole('group', { name: 'Meeting time' })).toBeInTheDocument();
    expect(list('Hour')).toHaveTextContent('14');
    expect(list('Minutes')).toHaveTextContent('30');
    expect(list('Hour')).toHaveAttribute('aria-invalid', 'true');
    expect(list('Minutes')).toHaveAttribute('aria-required', 'true');
  });

  it('takes its name from a visible label', () => {
    render(
      <>
        <span id="when">Call at</span>
        <TimeInput {...props} aria-label={undefined} aria-labelledby="when" />
      </>,
    );
    expect(screen.getByRole('combobox', { name: 'Call at Hour' })).toBeInTheDocument();
    expect(screen.getByRole('combobox', { name: 'Call at Minutes' })).toBeInTheDocument();
  });

  it('chooses an hour and minutes with the keyboard (WCAG 2.1.1)', async () => {
    const onValueChange = vi.fn();
    const { container } = render(
      <TimeInput {...props} defaultValue="09:00" name="at" onValueChange={onValueChange} />,
    );
    list('Hour').focus();
    await userEvent.keyboard('{Enter}{ArrowDown}{Enter}');
    expect(onValueChange).toHaveBeenLastCalledWith('10:00');
    list('Minutes').focus();
    await userEvent.keyboard('{Enter}{ArrowDown}{Enter}');
    expect(onValueChange).toHaveBeenLastCalledWith('10:05');
    expect(container.querySelector('input[name="at"]')).toHaveValue('10:05');
  });

  it('completes the time when only one list was used', async () => {
    const onValueChange = vi.fn();
    render(<TimeInput {...props} onValueChange={onValueChange} value="" />);
    list('Hour').focus();
    await userEvent.keyboard('{Enter}{Home}{Enter}');
    expect(onValueChange).toHaveBeenLastCalledWith('00:00');
    // Controlled: the value stays what the product passes.
    expect(list('Hour')).toHaveTextContent('--');
  });

  it('keeps a stored minute that is off the step', async () => {
    render(<TimeInput {...props} defaultValue="09:07" step={15} />);
    list('Minutes').focus();
    await userEvent.keyboard('{Enter}');
    expect(screen.getAllByRole('option').map((option) => option.textContent)).toEqual([
      '00',
      '07',
      '15',
      '30',
      '45',
    ]);
  });

  it('writes the hours in the locale and ignores a value that is not a time', () => {
    const { rerender } = render(<TimeInput {...props} locale="en-US" value="14:30" />);
    expect(list('Hour')).toHaveTextContent(/2\sPM/);
    rerender(<TimeInput {...props} value="25:99" />);
    expect(list('Hour')).toHaveTextContent('--');
  });

  it('says why it is disabled (WCAG 3.3.2)', () => {
    render(<TimeInput {...props} disabled disabledReason="Already confirmed" name="at" />);
    expect(list('Hour')).toHaveAttribute('aria-disabled', 'true');
    expect(list('Hour')).toHaveAccessibleDescription('Already confirmed');
  });

  it('takes ref and native attributes, and renders on the server', () => {
    const ref = createRef<HTMLDivElement>();
    render(<TimeInput {...props} className="mt-2" data-testid="time" ref={ref} />);
    expect(screen.getByTestId('time')).toBe(ref.current);
    expect(ref.current).toHaveClass('mt-2');
    expect(renderToStaticMarkup(<TimeInput {...props} defaultValue="14:30" />)).toContain(
      'role="group"',
    );
  });
});
