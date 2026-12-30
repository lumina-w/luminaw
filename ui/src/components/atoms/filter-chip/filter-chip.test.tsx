import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { FilterChip } from '@/components/atoms/filter-chip';
import { modes, pairContrast } from '@/tokens/contrast';

describe('FilterChip', () => {
  it('is a toggle named by its text and count (WCAG 2.5.3, 4.1.2)', () => {
    const { rerender } = render(
      <FilterChip count={3} selected={false}>
        Design
      </FilterChip>,
    );
    const chip = screen.getByRole('button', { name: 'Design 3' });
    expect(chip).toHaveAttribute('type', 'button');
    expect(chip).toHaveAttribute('aria-pressed', 'false');
    rerender(
      <FilterChip count={3} selected>
        Design
      </FilterChip>,
    );
    expect(chip).toHaveAttribute('aria-pressed', 'true');
    expect(chip).toHaveAccessibleName('Design 3');
  });

  it('marks the selected chip with a check, not only with colour (WCAG 1.4.1)', () => {
    const { container, rerender } = render(<FilterChip selected={false}>Design</FilterChip>);
    expect(container.querySelector('svg')).toBeNull();
    rerender(<FilterChip selected>Design</FilterChip>);
    expect(container.querySelector('svg')).toHaveAttribute('aria-hidden', 'true');
  });

  it('calls onClick with the pointer and the keyboard (WCAG 2.1.1)', async () => {
    const user = userEvent.setup();
    const onClick = vi.fn();
    render(
      <FilterChip onClick={onClick} selected={false}>
        Design
      </FilterChip>,
    );
    await user.click(screen.getByRole('button'));
    await user.keyboard('{Enter}');
    await user.keyboard(' ');
    expect(onClick).toHaveBeenCalledTimes(3);
  });

  it('stays focusable, ignores clicks and says why when disabled (WCAG 1.4.13)', async () => {
    const user = userEvent.setup();
    const onClick = vi.fn();
    render(
      <FilterChip disabled disabledReason="No posts yet" onClick={onClick} selected={false}>
        Design
      </FilterChip>,
    );
    const chip = screen.getByRole('button', { name: 'Design' });
    expect(chip).toHaveAttribute('aria-disabled', 'true');
    expect(chip).toHaveAccessibleDescription('No posts yet');
    await user.tab();
    expect(chip).toHaveFocus();
    expect(await screen.findByText('No posts yet', { selector: '[data-side]' })).toBeVisible();
    await user.keyboard('{Enter}');
    await user.click(chip);
    expect(onClick).not.toHaveBeenCalled();
    await user.keyboard('{Escape}');
    expect(screen.queryByText('No posts yet', { selector: '[data-side]' })).toBeNull();
  });

  it('keeps its text at 4.5:1 in both states and themes (WCAG 1.4.3)', () => {
    const pairs = [
      ['text-primary', 'bg-canvas'],
      ['text-link', 'bg-canvas'],
      ['text-secondary', 'bg-canvas'],
      ['text-on-action', 'action-primary'],
      ['text-on-action', 'action-primary-hover'],
    ] as const;
    for (const mode of modes)
      for (const [foreground, background] of pairs)
        expect(
          pairContrast({ foreground, background }, mode),
          `${foreground} on ${background} in ${mode}`,
        ).toBeGreaterThanOrEqual(4.5);
  });

  it('is at least 24 px high and keeps the focus outline (WCAG 2.4.7, 2.5.8)', () => {
    render(<FilterChip selected={false}>Design</FilterChip>);
    const chip = screen.getByRole('button');
    // 6 px of padding above and below a line of at least 12 px.
    expect(chip).toHaveClass('py-1.5');
    expect(chip.className).not.toMatch(/outline-none|outline-0/);
  });
});
