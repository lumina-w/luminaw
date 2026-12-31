'use client';

import type { ComponentProps } from 'react';
import { Button } from '@/components/atoms/button/button';

export interface CookiePreferencesProps extends Omit<
  ComponentProps<'button'>,
  'children' | 'disabled' | 'onClick'
> {
  /** The text of the button, such as "Cookie preferences". */
  label: string;
  /** Called when the person wants to change what they accepted. */
  onOpen: () => void;
}

/** The way back to the choice about cookies, for the foot of a site or the page of an account. */
export function CookiePreferences({ label, onOpen, ...props }: CookiePreferencesProps) {
  return (
    <Button {...props} onClick={() => onOpen()} variant="ghost">
      {label}
    </Button>
  );
}
