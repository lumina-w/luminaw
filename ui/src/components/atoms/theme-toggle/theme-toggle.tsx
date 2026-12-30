'use client';

import { Moon, Sun } from 'lucide-react';
import type { ComponentProps } from 'react';
import { IconButton } from '@/components/atoms/icon-button/icon-button';
import { cn } from '@/lib/cn';

export type Theme = 'light' | 'dark';

export interface ThemeToggleProps extends Omit<
  ComponentProps<'button'>,
  'aria-label' | 'children' | 'disabled' | 'onChange'
> {
  /** The accessible name, a state (Dark theme): pressed means it is on. */
  label: string;
  /** Called with the theme to change to; the product stores and applies it. */
  onThemeChange: (theme: Theme) => void;
  /** The theme on display. */
  theme: Theme;
}

export function ThemeToggle({
  className,
  label,
  onThemeChange,
  theme,
  ...props
}: ThemeToggleProps) {
  const dark = theme === 'dark';
  return (
    <IconButton
      aria-label={label}
      // The page itself shows the state, so the button keeps its resting colours while pressed.
      className={cn('bg-surface text-fg', className)}
      icon={Moon}
      onClick={() => onThemeChange(dark ? 'light' : 'dark')}
      pressed={dark}
      pressedIcon={Sun}
      variant="secondary"
      {...props}
    />
  );
}
