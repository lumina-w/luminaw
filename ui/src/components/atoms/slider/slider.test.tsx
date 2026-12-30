import { fireEvent, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { Slider } from '@/components/atoms/slider';
import { modes, pairContrast } from '@/tokens/contrast';

describe('Slider', () => {
  it('is a slider with its name, range and value in words (WCAG 4.1.2)', () => {
    const onValueChange = vi.fn();
    const onChange = vi.fn();
    render(
      <Slider
        aria-label="Budget"
        defaultValue={20}
        formatValue={(value) => `${value} pages`}
        onChange={onChange}
        onValueChange={onValueChange}
        valued
      />,
    );
    const slider = screen.getByRole('slider', { name: 'Budget' });
    expect(slider).toHaveAttribute('aria-valuetext', '20 pages');
    expect(slider.style.getPropertyValue('--_fill')).toBe('20%');
    fireEvent.change(slider, { target: { value: '50' } });
    expect(onValueChange).toHaveBeenCalledWith(50);
    expect(onChange).toHaveBeenCalledOnce();
    expect(screen.getByText('50 pages')).toHaveAttribute('aria-hidden', 'true');
  });

  it('starts at its lowest value and survives an empty range', () => {
    render(
      <>
        <Slider aria-label="Plain" max={10} min={2} valued />
        <Slider aria-label="Flat" max={5} min={5} value={5} />
      </>,
    );
    expect(screen.getByRole('slider', { name: 'Plain' })).toHaveValue('2');
    expect(screen.getByText('2')).toBeVisible();
    const flat = screen.getByRole('slider', { name: 'Flat' });
    expect(flat.style.getPropertyValue('--_fill')).toBe('0%');
  });

  it('is a native control with a 44 px target and a focus outline (WCAG 2.1.1, 2.4.7, 2.5.8)', async () => {
    render(<Slider aria-label="Size" />);
    await userEvent.tab();
    const slider = screen.getByRole('slider');
    expect(slider).toHaveFocus();
    expect(slider).toHaveAttribute('type', 'range');
    expect(slider).toHaveClass('h-(--w-size-form-target)');
    expect(slider).not.toHaveClass('outline-none');
  });

  it('keeps the focus and its value and says why while it is disabled (WCAG 1.4.13)', async () => {
    const user = userEvent.setup();
    const onValueChange = vi.fn();
    render(
      <Slider
        aria-label="Size"
        defaultValue={5}
        disabled
        disabledReason="Set by your plan"
        onValueChange={onValueChange}
      />,
    );
    const slider = screen.getByRole('slider');
    expect(slider).toHaveAttribute('aria-disabled', 'true');
    expect(slider).toHaveAccessibleDescription('Set by your plan');
    await user.tab();
    expect(slider).toHaveFocus();
    expect(await screen.findByText('Set by your plan', { selector: '[data-side]' })).toBeVisible();
    await user.keyboard('{Escape}');
    expect(screen.queryByText('Set by your plan', { selector: '[data-side]' })).toBeNull();
    fireEvent.change(slider, { target: { value: '9' } });
    expect(slider).toHaveValue('5');
    expect(onValueChange).not.toHaveBeenCalled();
  });

  it('keeps its value at 4.5:1 and its track at 3:1 in both themes (WCAG 1.4.3, 1.4.11)', () => {
    for (const mode of modes)
      for (const background of ['bg-canvas', 'bg-surface'] as const) {
        expect(
          pairContrast({ foreground: 'text-primary', background }, mode),
        ).toBeGreaterThanOrEqual(4.5);
        expect(
          pairContrast({ foreground: 'border-strong', background }, mode),
        ).toBeGreaterThanOrEqual(3);
      }
  });
});
