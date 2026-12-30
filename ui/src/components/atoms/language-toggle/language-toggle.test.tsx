import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { LanguageToggle } from '@/components/atoms/language-toggle';
import { modes, pairContrast } from '@/tokens/contrast';

describe('LanguageToggle', () => {
  it('is a link to the page in the other language (WCAG 2.4.4, 2.5.3, 4.1.2)', () => {
    render(<LanguageToggle code="EN" href="/en/" lang="en" language="English" />);
    const link = screen.getByRole('link', { name: 'English, EN' });
    expect(link).toHaveAttribute('href', '/en/');
    expect(link).toHaveAttribute('hreflang', 'en');
  });

  it('marks its text with the language it is in (WCAG 3.1.2)', () => {
    render(<LanguageToggle code="ES" lang="es" language="Español" />);
    expect(screen.getByText('ES')).toHaveAttribute('lang', 'es');
    expect(screen.getByText(/Español/)).toHaveAttribute('lang', 'es');
  });

  it('is a button without href, and works with the keyboard (WCAG 2.1.1, 2.4.7, 2.5.8)', async () => {
    const user = userEvent.setup();
    const onClick = vi.fn();
    render(<LanguageToggle code="ES" lang="es" language="Español" onClick={onClick} />);
    const button = screen.getByRole('button', { name: 'Español, ES' });
    expect(button).toHaveAttribute('type', 'button');
    expect(button).toHaveClass('h-touch', 'min-w-touch');
    expect(button.className).not.toMatch(/outline-none|outline-0/);
    await user.tab();
    expect(button).toHaveFocus();
    await user.keyboard('{Enter}');
    expect(onClick).toHaveBeenCalledOnce();
  });

  it('keeps its text at 4.5:1 in both themes (WCAG 1.4.3)', () => {
    for (const mode of modes)
      for (const background of ['bg-surface', 'bg-subtle'] as const)
        for (const foreground of ['text-primary'] as const)
          expect(
            pairContrast({ foreground, background }, mode),
            `${foreground} on ${background} in ${mode}`,
          ).toBeGreaterThanOrEqual(4.5);
  });

  it('keeps its border at 3:1 in both themes (WCAG 1.4.11)', () => {
    for (const mode of modes)
      for (const background of ['bg-canvas', 'bg-surface'] as const)
        for (const foreground of ['border-strong'] as const)
          expect(
            pairContrast({ foreground, background }, mode),
            `${foreground} on ${background} in ${mode}`,
          ).toBeGreaterThanOrEqual(3);
  });
});
