import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { ChoiceChip } from '@/components/atoms/choice-chip';
import { modes, pairContrast } from '@/tokens/contrast';

describe('ChoiceChip', () => {
  it('is a radio named by its text, one per group (WCAG 2.5.3, 4.1.2)', async () => {
    const user = userEvent.setup();
    render(
      <>
        <ChoiceChip name="budget" value="s">
          Small
        </ChoiceChip>
        <ChoiceChip name="budget" value="m">
          Medium
        </ChoiceChip>
      </>,
    );
    await user.click(screen.getByText('Small'));
    expect(screen.getByRole('radio', { name: 'Small' })).toBeChecked();
    await user.click(screen.getByText('Medium'));
    expect(screen.getByRole('radio', { name: 'Medium' })).toBeChecked();
    expect(screen.getByRole('radio', { name: 'Small' })).not.toBeChecked();
  });

  it('is a checkbox that joins others when several options fit', async () => {
    const user = userEvent.setup();
    render(
      <>
        <ChoiceChip type="checkbox">Web</ChoiceChip>
        <ChoiceChip type="checkbox">Cloud</ChoiceChip>
      </>,
    );
    await user.click(screen.getByText('Web'));
    await user.click(screen.getByText('Cloud'));
    expect(screen.getByRole('checkbox', { name: 'Web' })).toBeChecked();
    expect(screen.getByRole('checkbox', { name: 'Cloud' })).toBeChecked();
  });

  it('carries a check mark, not only colour (WCAG 1.4.1)', () => {
    const { container } = render(<ChoiceChip defaultChecked>Web</ChoiceChip>);
    const mark = container.querySelector('svg');
    expect(mark).toHaveAttribute('aria-hidden', 'true');
    expect(mark).toHaveClass('hidden', 'peer-checked:block');
  });

  it('is chosen with the keyboard (WCAG 2.1.1)', async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();
    render(
      <ChoiceChip type="checkbox" onChange={onChange}>
        Web
      </ChoiceChip>,
    );
    await user.tab();
    expect(screen.getByRole('checkbox')).toHaveFocus();
    await user.keyboard(' ');
    expect(onChange).toHaveBeenCalledTimes(1);
    expect(screen.getByRole('checkbox')).toBeChecked();
  });

  it.each(['radio', 'checkbox'] as const)(
    'keeps the focus and its value and says why when a %s is disabled (WCAG 1.4.13)',
    async (type) => {
      const user = userEvent.setup();
      const onChange = vi.fn();
      render(
        <ChoiceChip type={type} disabled disabledReason="Not offered yet" onChange={onChange}>
          Large
        </ChoiceChip>,
      );
      const input = screen.getByRole(type, { name: 'Large' });
      expect(input).toHaveAttribute('aria-disabled', 'true');
      expect(input).toHaveAccessibleDescription('Not offered yet');
      await user.tab();
      expect(input).toHaveFocus();
      await user.click(screen.getByText('Large'));
      await user.keyboard(' ');
      expect(input).not.toBeChecked();
      expect(onChange).not.toHaveBeenCalled();
      expect(await screen.findByText('Not offered yet', { selector: '[data-side]' })).toBeVisible();
      await user.keyboard('{Escape}');
      expect(screen.queryByText('Not offered yet', { selector: '[data-side]' })).toBeNull();
    },
  );

  it('is named by its question in a fieldset (WCAG 1.3.1)', () => {
    render(
      <fieldset>
        <legend>Budget</legend>
        <ChoiceChip name="budget">Small</ChoiceChip>
      </fieldset>,
    );
    const group = screen.getByRole('group', { name: 'Budget' });
    expect(group).toContainElement(screen.getByRole('radio', { name: 'Small' }));
  });

  it('covers a 44 px chip and shows the focus around it (WCAG 2.4.7, 2.5.8)', () => {
    render(<ChoiceChip>Small</ChoiceChip>);
    expect(screen.getByRole('radio')).toHaveClass('absolute', 'inset-0', 'size-full');
    expect(screen.getByText('Small').closest('label')).toHaveClass(
      'min-h-(--w-size-form-target)',
      'has-focus-visible:outline-focus',
    );
  });

  it('keeps its text at 4.5:1 and its border at 3:1 (WCAG 1.4.3, 1.4.11)', () => {
    const pairs = [
      ['text-primary', 'bg-input'],
      ['text-link', 'bg-input'],
      ['text-on-action', 'action-primary'],
      ['text-on-action', 'action-primary-hover'],
    ] as const;
    for (const mode of modes) {
      for (const [foreground, background] of pairs)
        expect(
          pairContrast({ foreground, background }, mode),
          `${foreground} on ${background} in ${mode}`,
        ).toBeGreaterThanOrEqual(4.5);
      for (const background of ['bg-canvas', 'bg-surface'] as const)
        expect(
          pairContrast({ foreground: 'border-strong', background }, mode),
          `border on ${background} in ${mode}`,
        ).toBeGreaterThanOrEqual(3);
    }
  });
});
