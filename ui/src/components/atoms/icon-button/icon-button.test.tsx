import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { ExternalLink, Eye, EyeOff, Users, X } from 'lucide-react';
import type { MouseEvent } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it, vi } from 'vitest';
import { IconButton } from '@/components/atoms/icon-button';
import { modes, pairContrast } from '@/tokens/contrast';

const bubble = '[data-side]';

describe('IconButton', () => {
  it('renders on the server as a type="button" named by aria-label (WCAG 1.1.1, 4.1.2)', () => {
    const html = renderToStaticMarkup(<IconButton icon={X} aria-label="Close" />);
    expect(html).toContain('type="button"');
    expect(html).toContain('aria-label="Close"');
    expect(html).toContain('aria-hidden="true"');
    expect(html).not.toContain('aria-pressed');
  });

  it('calls onClick with the pointer and the keyboard (WCAG 2.1.1)', async () => {
    const user = userEvent.setup();
    const onClick = vi.fn();
    render(<IconButton icon={X} aria-label="Close" onClick={onClick} />);
    await user.click(screen.getByRole('button', { name: 'Close' }));
    screen.getByRole('button').focus();
    await user.keyboard('{Enter}');
    await user.keyboard(' ');
    expect(onClick).toHaveBeenCalledTimes(3);
  });

  it('is 44 px in both shapes, also with a counter (WCAG 2.5.8)', () => {
    render(
      <>
        <IconButton icon={X} aria-label="Close" />
        <IconButton icon={X} aria-label="Dismiss" shape="circle" />
        <IconButton icon={Users} aria-label="Members" count={12} />
      </>,
    );
    expect(screen.getByRole('button', { name: 'Close' })).toHaveClass(
      'size-touch',
      'rounded-control',
    );
    expect(screen.getByRole('button', { name: 'Dismiss' })).toHaveClass(
      'size-touch',
      'rounded-(--w-radius-round)',
    );
    expect(screen.getByRole('button', { name: 'Members 12' })).toHaveClass('min-w-touch');
  });

  it('exposes a toggle with aria-pressed and one name in both states (WCAG 4.1.2)', () => {
    const toggle = (pressed: boolean) => (
      <IconButton aria-label="Show password" icon={Eye} pressed={pressed} pressedIcon={EyeOff} />
    );
    const { rerender } = render(toggle(false));
    const button = screen.getByRole('button', { name: 'Show password' });
    expect(button).toHaveAttribute('aria-pressed', 'false');
    const [shown, hidden] = button.querySelectorAll('svg');
    expect(shown).toHaveClass('opacity-100');
    expect(hidden).toHaveClass('opacity-0');
    rerender(toggle(true));
    expect(button).toHaveAccessibleName('Show password');
    expect(button).toHaveAttribute('aria-pressed', 'true');
    expect(shown).toHaveClass('opacity-0');
    expect(hidden).toHaveClass('opacity-100');
  });

  it('stays focusable, ignores clicks and says why when disabled (WCAG 1.4.13)', async () => {
    const user = userEvent.setup();
    const onClick = vi.fn();
    render(
      <IconButton
        aria-label="Close"
        disabled
        disabledReason="Nothing to close yet"
        icon={X}
        onClick={onClick}
      />,
    );
    const button = screen.getByRole('button', { name: 'Close' });
    expect(button).toHaveAttribute('aria-disabled', 'true');
    expect(button).not.toBeDisabled();
    expect(button).toHaveAccessibleDescription('Nothing to close yet');
    await user.tab();
    expect(button).toHaveFocus();
    expect(await screen.findByText('Nothing to close yet', { selector: bubble })).toBeVisible();
    await user.keyboard('{Enter}');
    await user.click(button);
    expect(onClick).not.toHaveBeenCalled();
    await user.keyboard('{Escape}');
    expect(screen.queryByText('Nothing to close yet', { selector: bubble })).toBeNull();
    expect(button).toHaveFocus();
  });

  it('shows a spinner, keeps its focus and says what runs while loading', async () => {
    const user = userEvent.setup();
    const onClick = vi.fn();
    const button = (loading: boolean) => (
      <IconButton
        aria-label="Send"
        icon={X}
        loading={loading}
        loadingReason="Sending"
        onClick={onClick}
      />
    );
    const { rerender } = render(button(false));
    await user.tab();
    expect(screen.getByRole('button')).toHaveFocus();
    expect(screen.getByRole('button')).not.toHaveAttribute('aria-describedby');
    rerender(button(true));
    const busy = screen.getByRole('button', { name: 'Send' });
    expect(busy).toHaveFocus();
    expect(busy).toHaveAttribute('aria-busy', 'true');
    expect(busy).toHaveAttribute('aria-disabled', 'true');
    expect(busy).toHaveAccessibleDescription('Sending');
    expect(busy.querySelectorAll('svg')).toHaveLength(1);
    expect(busy.querySelector('svg')).toHaveClass('w-spin');
    await user.click(busy);
    expect(onClick).not.toHaveBeenCalled();
  });

  it('says why it is disabled when it is loading too', () => {
    render(
      <IconButton
        aria-label="Send"
        disabled
        disabledReason="Write a message first"
        icon={X}
        loading
        loadingReason="Sending"
      />,
    );
    expect(screen.getByRole('button')).toHaveAccessibleDescription('Write a message first');
  });

  it('draws a link with asChild, named by its text, and stops it while disabled', async () => {
    const user = userEvent.setup();
    const onClick = vi.fn((event: MouseEvent) => event.preventDefault());
    const link = (disabled: boolean) => (
      <IconButton
        asChild
        count={3}
        disabled={disabled}
        disabledReason="Not yet"
        icon={ExternalLink}
        onClick={onClick}
      >
        <a href="/site">Company site</a>
      </IconButton>
    );
    const { rerender } = render(link(false));
    const anchor = screen.getByRole('link', { name: 'Company site 3' });
    expect(anchor).toHaveAttribute('href', '/site');
    expect(anchor).not.toHaveAttribute('type');
    expect(anchor).toHaveClass('size-touch');
    expect(screen.getByText('Company site')).toHaveClass('sr-only');
    await user.click(anchor);
    expect(onClick).toHaveBeenCalledTimes(1);
    rerender(link(true));
    expect(anchor).toHaveAttribute('aria-disabled', 'true');
    expect(anchor).toHaveAccessibleDescription('Not yet');
    await user.click(anchor);
    expect(onClick).toHaveBeenCalledTimes(1);
  });

  it('keeps every icon at 3:1 on its fill, in both themes (WCAG 1.4.11)', () => {
    const pairs = [
      ['text-secondary', 'bg-canvas'],
      ['text-secondary', 'bg-surface'],
      ['text-primary', 'bg-subtle'],
      ['text-primary', 'bg-surface'],
      ['text-link', 'accent-subtle'],
      ['status-danger', 'bg-canvas'],
      ['status-danger', 'bg-surface'],
      ['status-danger', 'status-danger-subtle'],
      ['border-strong', 'bg-surface'],
    ] as const;
    for (const mode of modes)
      for (const [foreground, background] of pairs)
        expect(
          pairContrast({ foreground, background }, mode),
          `${foreground} on ${background} in ${mode}`,
        ).toBeGreaterThanOrEqual(3);
  });

  it('keeps the focus outline of the library on every variant (WCAG 2.4.7)', () => {
    render(
      <>
        <IconButton icon={X} aria-label="Close" />
        <IconButton icon={Eye} aria-label="Show password" variant="field" />
      </>,
    );
    for (const button of screen.getAllByRole('button'))
      expect(button.className).not.toMatch(/outline-none|outline-0/);
  });
});
