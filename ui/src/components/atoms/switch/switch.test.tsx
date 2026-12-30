import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { Switch } from '@/components/atoms/switch';
import { modes, pairContrast } from '@/tokens/contrast';

describe('Switch', () => {
  it('is a switch named by its setting (WCAG 2.5.3, 4.1.2)', async () => {
    const onChange = vi.fn();
    render(<Switch onChange={onChange}>Email notifications</Switch>);
    const control = screen.getByRole('switch', { name: 'Email notifications' });
    expect(control).not.toBeChecked();
    await userEvent.click(screen.getByText('Email notifications'));
    expect(control).toBeChecked();
    expect(onChange).toHaveBeenCalledOnce();
  });

  it('changes with the space bar (WCAG 2.1.1)', async () => {
    render(<Switch>Email</Switch>);
    await userEvent.tab();
    await userEvent.keyboard(' ');
    expect(screen.getByRole('switch')).toBeChecked();
  });

  it('moves its hidden thumb, so its state is not only a colour (WCAG 1.1.1, 1.4.1)', () => {
    render(<Switch defaultChecked>Email</Switch>);
    const track = screen.getByRole('switch').nextElementSibling;
    expect(track).toHaveAttribute('aria-hidden', 'true');
    expect(track?.className).toContain('peer-checked:[&>span]:translate-x-');
  });

  it.each([true, false])(
    'keeps its value and says why while it is disabled, chosen %s (WCAG 1.4.13)',
    async (chosen) => {
      const user = userEvent.setup();
      const onChange = vi.fn();
      render(
        <Switch defaultChecked={chosen} disabled disabledReason="Not yet" onChange={onChange}>
          Option
        </Switch>,
      );
      const control = screen.getByRole<HTMLInputElement>('switch', { name: 'Option' });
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
    render(<Switch>Option</Switch>);
    await userEvent.tab();
    const control = screen.getByRole('switch');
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
