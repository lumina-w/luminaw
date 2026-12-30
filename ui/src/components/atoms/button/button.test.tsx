import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Mail, Save } from 'lucide-react';
import type { MouseEvent } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it, vi } from 'vitest';
import { Button } from '@/components/atoms/button';
import { modes, pairContrast } from '@/tokens/contrast';

const bubble = '[data-side]';

describe('Button', () => {
  it('renders on the server as a type="button" named by its label (WCAG 4.1.2)', () => {
    const html = renderToStaticMarkup(
      <Button variant="secondary" icon={Save}>
        Save
      </Button>,
    );
    expect(html).toContain('type="button"');
    expect(html).toContain('Save');
  });

  it('calls onClick with the pointer and the keyboard (WCAG 2.1.1)', async () => {
    const user = userEvent.setup();
    const onClick = vi.fn();
    render(
      <Button icon={Save} onClick={onClick}>
        Save
      </Button>,
    );
    await user.click(screen.getByRole('button', { name: 'Save' }));
    screen.getByRole('button').focus();
    await user.keyboard('{Enter}');
    await user.keyboard(' ');
    expect(onClick).toHaveBeenCalledTimes(3);
  });

  it('stays focusable, ignores clicks and says why when disabled (WCAG 4.1.2)', async () => {
    const user = userEvent.setup();
    const onClick = vi.fn();
    render(
      <Button icon={Save} disabled disabledReason="Fill in every field first" onClick={onClick}>
        Save
      </Button>,
    );
    const button = screen.getByRole('button', { name: 'Save' });
    expect(button).toHaveAttribute('aria-disabled', 'true');
    expect(button).not.toBeDisabled();
    expect(button).toHaveAccessibleDescription('Fill in every field first');
    await user.tab();
    expect(button).toHaveFocus();
    expect(
      await screen.findByText('Fill in every field first', { selector: bubble }),
    ).toBeVisible();
    await user.click(button);
    expect(onClick).not.toHaveBeenCalled();
  });

  it('keeps the label, shows a spinner and disables itself while loading', async () => {
    const user = userEvent.setup();
    const onClick = vi.fn();
    render(
      <Button loading loadingReason="Sending the link" icon={Mail} onClick={onClick}>
        Send link
      </Button>,
    );
    const button = screen.getByRole('button', { name: 'Send link' });
    expect(button).toHaveAttribute('aria-busy', 'true');
    expect(button).toHaveAttribute('aria-disabled', 'true');
    expect(button).toHaveClass('opacity-(--w-opacity-disabled)', 'cursor-progress');
    expect(button.querySelectorAll('svg')).toHaveLength(1);
    expect(button.querySelector('svg')).toHaveClass('w-spin');
    expect(button).toHaveAccessibleDescription('Sending the link');
    await user.click(button);
    expect(onClick).not.toHaveBeenCalled();
  });

  it('keeps its focus and shows no tooltip when it starts and stops loading', async () => {
    const user = userEvent.setup();
    const button = (loading: boolean) => (
      <Button icon={Save} loading={loading} loadingReason="Saving your changes">
        Save
      </Button>
    );
    const { rerender } = render(button(false));
    await user.tab();
    expect(screen.getByRole('button')).toHaveFocus();
    expect(screen.getByRole('button')).not.toHaveAttribute('aria-describedby');
    expect(document.querySelector(bubble)).toBeNull();
    rerender(button(true));
    expect(screen.getByRole('button')).toHaveFocus();
    expect(screen.getByRole('button')).toHaveAccessibleDescription('Saving your changes');
    rerender(button(false));
    expect(screen.getByRole('button')).toHaveFocus();
  });

  it('adds the reason to a description it already has', () => {
    render(
      <>
        <p id="hint">Saved every minute</p>
        <Button icon={Save} aria-describedby="hint" disabled disabledReason="Nothing to save">
          Save
        </Button>
      </>,
    );
    expect(screen.getByRole('button')).toHaveAccessibleDescription(
      'Saved every minute Nothing to save',
    );
  });

  it('keeps a 44 px hit area on the small size and fills the width when asked (WCAG 2.5.8)', () => {
    render(
      <>
        <Button icon={Save} size="sm">
          Small
        </Button>
        <Button icon={Save} fullWidth>
          Wide
        </Button>
      </>,
    );
    expect(screen.getByRole('button', { name: 'Small' })).toHaveClass('before:h-touch');
    expect(screen.getByRole('button', { name: 'Wide' })).toHaveClass('h-control-md', 'w-full');
  });

  it('leads with a decorative icon, so its name is the label alone (WCAG 2.5.3)', () => {
    render(<Button icon={Mail}>Send link</Button>);
    const button = screen.getByRole('button');
    expect(button.firstElementChild?.tagName.toLowerCase()).toBe('svg');
    expect(button.querySelector('svg')).toHaveAttribute('aria-hidden', 'true');
    expect(button).toHaveAccessibleName('Send link');
    expect(button).toHaveClass('cursor-pointer');
  });

  it('never shows an icon on the ghost variants', () => {
    render(
      <>
        <Button variant="ghost">Cancel</Button>
        <Button variant="dangerGhost">Delete</Button>
      </>,
    );
    for (const button of screen.getAllByRole('button'))
      expect(button.querySelector('svg')).toBeNull();
  });

  it('gives its look to a link with asChild and stops it while disabled', async () => {
    const user = userEvent.setup();
    const onClick = vi.fn((event: MouseEvent) => event.preventDefault());
    const link = (disabled: boolean) => (
      <Button asChild icon={Mail} disabled={disabled} disabledReason="Not yet" onClick={onClick}>
        <a href="/contact">Contact</a>
      </Button>
    );
    const { rerender } = render(link(false));
    const anchor = screen.getByRole('link', { name: 'Contact' });
    expect(anchor).toHaveClass('bg-action');
    expect(anchor).not.toHaveAttribute('type');
    expect(anchor.firstElementChild?.tagName.toLowerCase()).toBe('svg');
    await user.click(anchor);
    expect(onClick).toHaveBeenCalledTimes(1);
    rerender(link(true));
    const blocked = screen.getByRole('link', { name: 'Contact' });
    expect(blocked).toHaveAttribute('aria-disabled', 'true');
    await user.click(blocked);
    expect(onClick).toHaveBeenCalledTimes(1);
  });

  it('keeps every label at 4.5:1 on its fill, in both themes (WCAG 1.4.3)', () => {
    // [label, fill] of each variant; the transparent ones over the surfaces they sit on.
    const pairs = [
      ['text-on-action', 'action-primary'],
      ['text-on-action', 'action-primary-hover'],
      ['text-primary', 'bg-surface'],
      ['text-primary', 'bg-subtle'],
      ['text-link', 'bg-canvas'],
      ['text-link', 'bg-surface'],
      ['text-link', 'bg-subtle'],
      ['text-on-action', 'action-danger'],
      ['text-on-action', 'action-danger-hover'],
      ['status-danger', 'bg-canvas'],
      ['status-danger', 'bg-surface'],
      ['status-danger', 'status-danger-subtle'],
    ] as const;
    for (const mode of modes)
      for (const [foreground, background] of pairs)
        expect(
          pairContrast({ foreground, background }, mode),
          `${foreground} on ${background} in ${mode}`,
        ).toBeGreaterThanOrEqual(4.5);
  });

  it('keeps the focus outline of the library on every variant (WCAG 2.4.7)', () => {
    render(
      <>
        <Button icon={Save}>Save</Button>
        <Button variant="ghost">Cancel</Button>
      </>,
    );
    for (const button of screen.getAllByRole('button'))
      expect(button.className).not.toMatch(/outline-none|outline-0/);
  });

  it('closes the reason with Escape and keeps the focus (WCAG 1.4.13)', async () => {
    const user = userEvent.setup();
    render(
      <Button icon={Save} disabled disabledReason="Fill in every field first">
        Save
      </Button>,
    );
    await user.tab();
    expect(
      await screen.findByText('Fill in every field first', { selector: bubble }),
    ).toBeVisible();
    await user.keyboard('{Escape}');
    expect(screen.queryByText('Fill in every field first', { selector: bubble })).toBeNull();
    expect(screen.getByRole('button', { name: 'Save' })).toHaveFocus();
  });
});
