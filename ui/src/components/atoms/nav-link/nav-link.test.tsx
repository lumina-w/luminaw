import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { NavLink } from '@/components/atoms/nav-link';
import { modes, pairContrast } from '@/tokens/contrast';

describe('NavLink', () => {
  it.each(['bar', 'pill'] as const)(
    'says which page is on display with a %s, not only with its look (WCAG 1.4.1, 4.1.2)',
    (variant) => {
      render(
        <>
          <NavLink current href="/blog" variant={variant}>
            Blog
          </NavLink>
          <NavLink href="/about" variant={variant}>
            About
          </NavLink>
        </>,
      );
      const blog = screen.getByRole('link', { name: 'Blog' });
      expect(blog).toHaveAttribute('aria-current', 'page');
      expect(blog).toHaveAttribute('data-nav-link', variant);
      expect(screen.getByRole('link', { name: 'About' })).not.toHaveAttribute('aria-current');
    },
  );

  it('opens another site in a new tab, with a safe rel and the icon first', () => {
    render(
      <>
        <NavLink external href="https://example.com">
          Docs
        </NavLink>
        <NavLink external href="https://example.com" target="docs">
          Help
        </NavLink>
      </>,
    );
    const link = screen.getByRole('link', { name: 'Docs' });
    expect(link).toHaveAttribute('target', '_blank');
    expect(link).toHaveAttribute('rel', 'noopener noreferrer');
    expect(link.firstElementChild?.tagName.toLowerCase()).toBe('svg');
    expect(screen.getByRole('link', { name: 'Help' })).toHaveAttribute('target', 'docs');
  });

  it('reads its state after its label (WCAG 2.4.4)', () => {
    render(
      <NavLink badge="Beta" href="/reports" variant="pill">
        Reports
      </NavLink>,
    );
    expect(screen.getByRole('link', { name: /^Reports\s*Beta$/ })).toBeVisible();
  });

  it('keeps a disabled link focusable, goes nowhere and says why (WCAG 1.4.13)', async () => {
    const user = userEvent.setup();
    const onClick = vi.fn();
    render(
      <NavLink current disabled disabledReason="Opens in March" href="/reports" onClick={onClick}>
        Reports
      </NavLink>,
    );
    const link = screen.getByRole('link', { name: 'Reports' });
    expect(link).toHaveAttribute('aria-disabled', 'true');
    expect(link).not.toHaveAttribute('href');
    expect(link).not.toHaveAttribute('aria-current');
    expect(link).toHaveAccessibleDescription('Opens in March');
    await user.tab();
    expect(link).toHaveFocus();
    expect(await screen.findByText('Opens in March', { selector: '[data-side]' })).toBeVisible();
    await user.keyboard('{Escape}');
    expect(screen.queryByText('Opens in March', { selector: '[data-side]' })).toBeNull();
    await user.click(link);
    expect(onClick).not.toHaveBeenCalled();
  });

  it('is followed with the keyboard, with its focus outline and a 44 px target (WCAG 2.1.1, 2.4.7, 2.5.8)', async () => {
    const user = userEvent.setup();
    const onClick = vi.fn((event: React.MouseEvent) => event.preventDefault());
    render(
      <NavLink href="/about" onClick={onClick}>
        About
      </NavLink>,
    );
    await user.tab();
    const link = screen.getByRole('link');
    expect(link).toHaveFocus();
    expect(link).toHaveClass('min-h-touch');
    expect(link.className).not.toMatch(/outline-none|outline-0/);
    await user.keyboard('{Enter}');
    expect(onClick).toHaveBeenCalledOnce();
  });

  it('keeps its text at 4.5:1 in both themes (WCAG 1.4.3)', () => {
    for (const mode of modes)
      for (const background of ['bg-canvas', 'bg-surface', 'bg-subtle'] as const)
        for (const foreground of ['text-primary', 'text-secondary', 'text-link'] as const)
          expect(
            pairContrast({ foreground, background }, mode),
            `${foreground} on ${background} in ${mode}`,
          ).toBeGreaterThanOrEqual(4.5);
  });
});
