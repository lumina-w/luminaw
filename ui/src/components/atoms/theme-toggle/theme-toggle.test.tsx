import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { ThemeToggle } from '@/components/atoms/theme-toggle';
import { modes, pairContrast } from '@/tokens/contrast';

describe('ThemeToggle', () => {
  it('keeps one name and says with its pressed state if the dark theme is on (WCAG 1.1.1, 4.1.2)', () => {
    const { container, rerender } = render(
      <ThemeToggle label="Dark theme" onThemeChange={() => {}} theme="light" />,
    );
    const button = screen.getByRole('button', { name: 'Dark theme' });
    expect(button).toHaveAttribute('aria-pressed', 'false');
    rerender(<ThemeToggle label="Dark theme" onThemeChange={() => {}} theme="dark" />);
    expect(button).toHaveAttribute('aria-pressed', 'true');
    for (const icon of container.querySelectorAll('svg'))
      expect(icon).toHaveAttribute('aria-hidden', 'true');
  });

  it('asks for the other theme with the pointer and the keyboard (WCAG 2.1.1, 2.4.7)', async () => {
    const user = userEvent.setup();
    const onThemeChange = vi.fn();
    const { rerender } = render(
      <ThemeToggle label="Dark theme" onThemeChange={onThemeChange} theme="light" />,
    );
    await user.click(screen.getByRole('button'));
    expect(onThemeChange).toHaveBeenLastCalledWith('dark');
    rerender(<ThemeToggle label="Dark theme" onThemeChange={onThemeChange} theme="dark" />);
    expect(screen.getByRole('button')).toHaveFocus();
    expect(screen.getByRole('button').className).not.toMatch(/outline-none|outline-0/);
    await user.keyboard(' ');
    expect(onThemeChange).toHaveBeenLastCalledWith('light');
  });

  it('keeps its icon and its border at 3:1 in both themes (WCAG 1.4.11)', () => {
    for (const mode of modes)
      for (const background of ['bg-canvas', 'bg-surface'] as const)
        for (const foreground of ['text-primary', 'border-strong'] as const)
          expect(
            pairContrast({ foreground, background }, mode),
            `${foreground} on ${background} in ${mode}`,
          ).toBeGreaterThanOrEqual(3);
  });
});
