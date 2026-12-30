import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import type { ComponentProps } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import { Link } from '@/components/atoms/link';
import { modes, pairContrast } from '@/tokens/contrast';

function RouterLink({ children, to, ...props }: ComponentProps<'a'> & { to: string }) {
  return (
    <a data-router="true" href={to} {...props}>
      {children}
    </a>
  );
}

describe('Link', () => {
  it('renders on the server as a semibold anchor, so colour is not its only cue (WCAG 1.4.1)', () => {
    const html = renderToStaticMarkup(<Link href="/terms">Terms</Link>);
    expect(html).toContain('href="/terms"');
    expect(html).toContain('no-underline');
    expect(html).toContain('font-(weight:--w-weight-emphasis)');
    expect(html).toContain('group-hover:bg-[length:100%_var(--w-border-width-thin)]');
    expect(html).not.toContain('<svg');
  });

  it('renders a router component through asChild, standalone at 44 px (WCAG 2.5.8)', () => {
    render(
      <Link asChild variant="standalone">
        <RouterLink to="/sign-up">Create an account</RouterLink>
      </Link>,
    );
    const link = screen.getByRole('link', { name: 'Create an account' });
    expect(link).toHaveAttribute('data-router', 'true');
    expect(link).toHaveAttribute('href', '/sign-up');
    expect(link.className).toContain('min-h-touch');
    expect(link.querySelector('svg')).toBeNull();
    expect(link.querySelector('span')).toHaveTextContent('Create an account');
  });

  it('opens an external link in a new tab and says so in its name (WCAG 2.4.4, 3.2.5)', () => {
    render(
      <Link href="https://example.com" externalLabel="(opens in a new tab)">
        Privacy policy
      </Link>,
    );
    const link = screen.getByRole('link', { name: 'Privacy policy (opens in a new tab)' });
    expect(link).toHaveAttribute('target', '_blank');
    expect(link).toHaveAttribute('rel', 'noopener noreferrer');
    expect(link.querySelector('svg')).toHaveClass('align-middle');
  });

  it('lets an explicit target replace the new tab and passes aria-current on', () => {
    render(
      <Link href="/terms" aria-current="page" target="docs" externalLabel="(opens in a new tab)">
        Terms
      </Link>,
    );
    const link = screen.getByRole('link', { name: 'Terms (opens in a new tab)' });
    expect(link).toHaveAttribute('target', 'docs');
    expect(link).toHaveAttribute('aria-current', 'page');
  });

  it('is reached with Tab, keeps the base focus outline and draws its underline (WCAG 2.4.7)', async () => {
    const user = userEvent.setup();
    render(<Link href="/terms">Terms</Link>);
    await user.tab();
    const link = screen.getByRole('link', { name: 'Terms' });
    expect(link).toHaveFocus();
    expect(link.className).not.toMatch(/outline-none|outline-0|outline-hidden/);
    expect(link.querySelector('span')?.className).toContain(
      'group-focus-visible:bg-[length:100%_var(--w-border-width-thin)]',
    );
  });

  it('keeps both tones at 4.5:1 on the surfaces, in both themes (WCAG 1.4.3)', () => {
    for (const mode of modes)
      for (const role of [
        'text-link',
        'text-link-hover',
        'text-secondary',
        'text-primary',
      ] as const)
        for (const surface of ['bg-canvas', 'bg-surface'] as const)
          expect(
            pairContrast({ foreground: role, background: surface }, mode),
            `${role} on ${surface} in ${mode}`,
          ).toBeGreaterThanOrEqual(4.5);
  });
});
