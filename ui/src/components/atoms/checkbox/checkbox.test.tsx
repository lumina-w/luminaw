import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { Checkbox } from '@/components/atoms/checkbox';
import { modes, pairContrast } from '@/tokens/contrast';

describe('Checkbox', () => {
  it('is named by its text, and the whole row changes it (WCAG 2.5.3, 4.1.2)', async () => {
    const onChange = vi.fn();
    render(<Checkbox onChange={onChange}>News</Checkbox>);
    const control = screen.getByRole('checkbox', { name: 'News' });
    await userEvent.click(screen.getByText('News'));
    expect(control).toBeChecked();
    expect(onChange).toHaveBeenCalledOnce();
  });

  it('changes with the space bar (WCAG 2.1.1)', async () => {
    render(<Checkbox>News</Checkbox>);
    await userEvent.tab();
    await userEvent.keyboard(' ');
    expect(screen.getByRole('checkbox')).toBeChecked();
  });

  it('carries a hidden check mark, not only a colour (WCAG 1.1.1, 1.4.1)', () => {
    const { container } = render(<Checkbox defaultChecked>News</Checkbox>);
    const mark = container.querySelector('svg');
    expect(mark?.closest('[aria-hidden="true"]')).not.toBeNull();
    expect(mark).toHaveClass('opacity-0');
    expect(mark?.parentElement?.className).toContain('peer-checked:[&>svg]:opacity-100');
  });

  it('is marked as invalid and described by its error (WCAG 3.3.1)', () => {
    render(
      <>
        <Checkbox aria-describedby="error" invalid>
          I accept the terms
        </Checkbox>
        <p id="error">Accept the terms to continue.</p>
      </>,
    );
    const control = screen.getByRole('checkbox');
    expect(control).toHaveAttribute('aria-invalid', 'true');
    expect(control).toHaveAccessibleDescription('Accept the terms to continue.');
  });

  it.each([true, false])(
    'keeps its value and says why while it is disabled, chosen %s (WCAG 1.4.13)',
    async (chosen) => {
      const user = userEvent.setup();
      const onChange = vi.fn();
      render(
        <Checkbox defaultChecked={chosen} disabled disabledReason="Not yet" onChange={onChange}>
          Option
        </Checkbox>,
      );
      const control = screen.getByRole<HTMLInputElement>('checkbox', { name: 'Option' });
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
    render(<Checkbox>Option</Checkbox>);
    await userEvent.tab();
    const control = screen.getByRole('checkbox');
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
