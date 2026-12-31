import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { CookiePreferences } from '@/components/molecules/cookie-preferences';

describe('CookiePreferences', () => {
  it('is a button that opens the choice (WCAG 2.1.1, 4.1.2)', async () => {
    const onOpen = vi.fn();
    render(<CookiePreferences className="mt-2" label="Cookie preferences" onOpen={onOpen} />);
    const button = screen.getByRole('button', { name: 'Cookie preferences' });
    expect(button).toHaveClass('mt-2');
    button.focus();
    await userEvent.keyboard('{Enter}');
    expect(onOpen).toHaveBeenCalledWith();
  });
});
