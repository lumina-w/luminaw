import { act, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { Select } from '@/components/atoms/select';
import { modes, pairContrast } from '@/tokens/contrast';

describe('Select', () => {
  const options = [
    { value: 'a', label: 'Alpha' },
    { value: 'b', label: 'Beta', disabled: true, disabledReason: 'Not in your plan' },
    { value: 'c', label: 'Gamma' },
  ];

  it('is a named list that opens on click and picks an option (WCAG 4.1.2)', async () => {
    const user = userEvent.setup();
    render(
      <Select
        aria-label="Plan"
        emptyText="No plans available"
        invalid
        options={options}
        placeholder="Choose"
      />,
    );
    const combobox = screen.getByRole('combobox', { name: 'Plan' });
    expect(combobox).toHaveTextContent('Choose');
    expect(combobox).toHaveAttribute('aria-invalid', 'true');
    expect(combobox).toHaveAttribute('aria-expanded', 'false');
    await user.click(combobox);
    expect(combobox).toHaveAttribute('aria-expanded', 'true');
    await user.click(screen.getByRole('option', { name: 'Gamma' }));
    expect(combobox).toHaveTextContent('Gamma');
    expect(combobox).toHaveAttribute('aria-expanded', 'false');
  });

  it('announces a required selection', () => {
    render(<Select aria-label="Plan" emptyText="No plans" options={[]} required />);
    expect(screen.getByRole('combobox', { name: 'Plan' })).toHaveAttribute('aria-required', 'true');
  });

  it('shows the reason of a disabled option and never picks it', async () => {
    const user = userEvent.setup();
    const onValueChange = vi.fn();
    render(
      <Select
        aria-label="Plan"
        emptyText="No plans available"
        onValueChange={onValueChange}
        options={options}
      />,
    );
    await user.click(screen.getByRole('combobox', { name: 'Plan' }));
    const beta = screen.getByRole('option', { name: 'Beta' });
    expect(beta).toHaveAttribute('data-disabled');
    expect(beta).toHaveAccessibleDescription('Not in your plan');
    await user.click(beta);
    expect(onValueChange).not.toHaveBeenCalled();
  });

  it('works with the keyboard and sends its value with a form (WCAG 2.1.1, 2.4.7)', async () => {
    const user = userEvent.setup();
    const onValueChange = vi.fn();
    render(
      <form>
        <Select
          aria-label="Plan"
          emptyText="No plans available"
          name="plan"
          onValueChange={onValueChange}
          options={options}
        />
      </form>,
    );
    const combobox = screen.getByRole('combobox', { name: 'Plan' });
    act(() => combobox.focus());
    expect(combobox).not.toHaveClass('outline-none');
    await user.keyboard('{Enter}');
    expect(combobox).toHaveAttribute('aria-expanded', 'true');
    await user.keyboard('{Escape}');
    expect(combobox).toHaveAttribute('aria-expanded', 'false');
    await user.keyboard('{ArrowDown}');
    expect(combobox).toHaveAttribute('aria-expanded', 'true');
    await user.keyboard('g');
    await user.keyboard('{Enter}');
    expect(onValueChange).toHaveBeenLastCalledWith('c');
    expect(document.querySelector('input[name="plan"]')).toHaveValue('c');
  });

  it('respects a controlled value and a controlled open state', async () => {
    const user = userEvent.setup();
    const onOpenChange = vi.fn();
    render(
      <Select
        aria-label="Plan"
        emptyText="No plans available"
        id="plan"
        onOpenChange={onOpenChange}
        open
        options={options}
        value="c"
      />,
    );
    // Open, the list hides the rest of the page from assistive technology.
    const combobox = screen.getByRole('combobox', { name: 'Plan', hidden: true });
    expect(combobox).toHaveAttribute('id', 'plan');
    expect(combobox).toHaveAttribute('aria-expanded', 'true');
    await user.click(screen.getByRole('option', { name: 'Alpha' }));
    expect(combobox).toHaveTextContent('Gamma');
    expect(onOpenChange).toHaveBeenCalledWith(false);
  });

  it('says so when no option can be picked', () => {
    render(
      <Select
        aria-label="Plan"
        defaultOpen
        emptyText="No plans available"
        options={[{ value: 'x', label: 'Only', disabled: true, disabledReason: 'Sold out' }]}
      />,
    );
    expect(screen.getByRole('option', { name: 'No plans available' })).toHaveAttribute(
      'aria-disabled',
      'true',
    );
  });

  it('passes its ref to the trigger', () => {
    const ref = { current: null as HTMLButtonElement | null };
    render(<Select aria-label="Plan" emptyText="None" options={options} ref={ref} />);
    expect(ref.current).toBe(screen.getByRole('combobox', { name: 'Plan' }));
  });

  it('is marked as invalid and described by its error (WCAG 3.3.1)', () => {
    render(
      <>
        <Select
          aria-describedby="error"
          aria-label="Plan"
          emptyText="None"
          invalid
          options={options}
        />
        <p id="error">Choose a plan.</p>
      </>,
    );
    expect(screen.getByRole('combobox')).toHaveAttribute('aria-invalid', 'true');
    expect(screen.getByRole('combobox')).toHaveAccessibleDescription('Choose a plan.');
  });

  it('keeps the focus, never opens and says why while it is disabled (WCAG 1.4.13)', async () => {
    const user = userEvent.setup();
    const onOpenChange = vi.fn();
    const onValueChange = vi.fn();
    render(
      <Select
        aria-label="Plan"
        defaultValue="a"
        disabled
        disabledReason="Locked after checkout"
        emptyText="None"
        name="plan"
        onOpenChange={onOpenChange}
        onValueChange={onValueChange}
        options={options}
      />,
    );
    const combobox = screen.getByRole('combobox', { name: 'Plan' });
    expect(combobox).toHaveAttribute('aria-disabled', 'true');
    expect(combobox).toHaveAccessibleDescription('Locked after checkout');
    await user.tab();
    expect(combobox).toHaveFocus();
    expect(
      await screen.findByText('Locked after checkout', { selector: '[data-side]' }),
    ).toBeVisible();
    await user.keyboard('{Escape}');
    expect(screen.queryByText('Locked after checkout', { selector: '[data-side]' })).toBeNull();
    await user.keyboard('g');
    await user.click(combobox);
    expect(combobox).toHaveAttribute('aria-expanded', 'false');
    expect(combobox).toHaveTextContent('Alpha');
    expect(onOpenChange).not.toHaveBeenCalled();
    expect(onValueChange).not.toHaveBeenCalled();
  });

  it('keeps its text at 4.5:1 and its border at 3:1 in both themes (WCAG 1.4.3, 1.4.11)', () => {
    for (const mode of modes) {
      for (const foreground of ['text-primary', 'text-secondary'] as const)
        for (const background of ['bg-input', 'bg-subtle'] as const)
          expect(
            pairContrast({ foreground, background }, mode),
            `${foreground} on ${background} in ${mode}`,
          ).toBeGreaterThanOrEqual(4.5);
      for (const foreground of ['border-strong', 'status-danger'] as const)
        for (const background of ['bg-canvas', 'bg-surface'] as const)
          expect(
            pairContrast({ foreground, background }, mode),
            `${foreground} on ${background} in ${mode}`,
          ).toBeGreaterThanOrEqual(3);
    }
  });
});
