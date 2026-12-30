import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { Radio } from '@/components/atoms/radio';
import { modes, pairContrast } from '@/tokens/contrast';

describe('Radio', () => {
  it('is named by its text and leaves one chosen per group (WCAG 1.3.1, 2.5.3, 4.1.2)', async () => {
    render(
      <fieldset>
        <legend>Billing</legend>
        <Radio name="billing" value="month">
          Month
        </Radio>
        <Radio name="billing" value="year">
          Year
        </Radio>
      </fieldset>,
    );
    expect(screen.getByRole('group', { name: 'Billing' })).toBeVisible();
    await userEvent.click(screen.getByText('Month'));
    expect(screen.getByRole('radio', { name: 'Month' })).toBeChecked();
    await userEvent.click(screen.getByText('Year'));
    expect(screen.getByRole('radio', { name: 'Year' })).toBeChecked();
    expect(screen.getByRole('radio', { name: 'Month' })).not.toBeChecked();
  });

  it('moves the choice with the arrows (WCAG 2.1.1)', async () => {
    const user = userEvent.setup();
    render(
      <>
        <Radio defaultChecked name="plan" value="a">
          A
        </Radio>
        <Radio name="plan" value="b">
          B
        </Radio>
      </>,
    );
    await user.tab();
    await user.keyboard('{ArrowDown}');
    expect(screen.getByRole('radio', { name: 'B' })).toBeChecked();
  });

  it('carries a hidden dot, not only a colour (WCAG 1.1.1, 1.4.1)', () => {
    render(<Radio defaultChecked>Month</Radio>);
    const circle = screen.getByRole('radio').nextElementSibling;
    expect(circle).toHaveAttribute('aria-hidden', 'true');
    expect(circle?.className).toContain('peer-checked:[&>span]:scale-100');
    expect(circle?.firstElementChild).toHaveClass('scale-0');
  });

  it.each([true, false])(
    'keeps its value and says why while it is disabled, chosen %s (WCAG 1.4.13)',
    async (chosen) => {
      const user = userEvent.setup();
      const onChange = vi.fn();
      render(
        <Radio defaultChecked={chosen} disabled disabledReason="Not yet" onChange={onChange}>
          Option
        </Radio>,
      );
      const control = screen.getByRole<HTMLInputElement>('radio', { name: 'Option' });
      expect(control).toHaveAttribute('aria-disabled', 'true');
      expect(control).toHaveAccessibleDescription('Not yet');
      await user.tab();
      expect(control).toHaveFocus();
      expect(await screen.findByText('Not yet', { selector: '[data-side]' })).toBeVisible();
      await user.keyboard('{Escape}');
      expect(screen.queryByText('Not yet', { selector: '[data-side]' })).toBeNull();
      await user.click(screen.getByText('Option'));
      await user.keyboard(' ');
      expect(control.checked).toBe(chosen);
      expect(onChange).not.toHaveBeenCalled();
    },
  );

  it('makes the whole row its target and shows the focus on the control (WCAG 2.4.7, 2.5.8)', async () => {
    render(<Radio>Option</Radio>);
    await userEvent.tab();
    const control = screen.getByRole('radio');
    expect(control).toHaveFocus();
    expect(control.closest('label')).toHaveClass('min-h-(--w-size-form-target)');
    expect(control.nextElementSibling).toHaveClass('peer-focus-visible:outline-focus');
  });

  it('keeps its text at 4.5:1 and its control at 3:1 in both themes (WCAG 1.4.3, 1.4.11)', () => {
    for (const mode of modes) {
      for (const background of ['bg-canvas', 'bg-surface'] as const) {
        expect(
          pairContrast({ foreground: 'text-primary', background }, mode),
        ).toBeGreaterThanOrEqual(4.5);
        expect(
          pairContrast({ foreground: 'border-strong', background }, mode),
        ).toBeGreaterThanOrEqual(3);
      }
      expect(
        pairContrast({ foreground: 'text-on-action', background: 'action-primary' }, mode),
      ).toBeGreaterThanOrEqual(3);
    }
  });
});
