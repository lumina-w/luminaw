import { Mail } from 'lucide-react';
import { act, fireEvent, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { DateInput, IconButton, Navbar, Toast, ToastRegion, useToasts } from '@/.';

afterEach(() => vi.useRealTimers());

describe('Toast', () => {
  it('leaves on its own after its duration and pauses while hovered or focused', () => {
    vi.useFakeTimers();
    const onClose = vi.fn();
    const { container } = render(
      <Toast onClose={onClose} title="Saved">
        Your changes were saved.
      </Toast>,
    );
    const toast = container.querySelector('.w-toast')!;
    expect(toast).toHaveClass('w-toast--success');
    expect(toast).toHaveTextContent('Your changes were saved.');
    act(() => vi.advanceTimersByTime(3000));
    fireEvent.mouseEnter(toast);
    act(() => vi.advanceTimersByTime(10000));
    expect(onClose).not.toHaveBeenCalled();
    fireEvent.focusIn(toast);
    fireEvent.mouseLeave(toast);
    fireEvent.focusOut(toast);
    act(() => vi.advanceTimersByTime(5000));
    expect(toast).toHaveAttribute('data-leaving');
    act(() => vi.advanceTimersByTime(200));
    expect(onClose).toHaveBeenCalledOnce();
  });

  it('does not resume while the pointer is still over it', () => {
    vi.useFakeTimers();
    const onClose = vi.fn();
    const { container } = render(
      <Toast onClose={onClose} title="Saved">
        Your changes were saved.
      </Toast>,
    );
    const toast = container.querySelector('.w-toast')!;
    const matches = vi.spyOn(toast, 'matches').mockReturnValue(true);
    fireEvent.focusIn(toast);
    fireEvent.focusOut(toast);
    act(() => vi.advanceTimersByTime(20000));
    expect(onClose).not.toHaveBeenCalled();
    matches.mockRestore();
  });

  it('keeps danger toasts until closed and announces them', async () => {
    const onClose = vi.fn();
    render(
      <Toast closeLabel="Dismiss" onClose={onClose} title="Not sent" tone="danger">
        Try again.
      </Toast>,
    );
    expect(screen.getByRole('alert')).toHaveTextContent('Not sent');
    await userEvent.click(screen.getByRole('button', { name: 'Dismiss' }));
    await vi.waitFor(() => expect(onClose).toHaveBeenCalledOnce());
  });

  it('stacks toasts in a polite region driven by useToasts', async () => {
    function Demo() {
      const { toasts, show, dismiss } = useToasts();
      return (
        <>
          <button
            onClick={() => show({ title: 'Copied', children: 'Ready to share.', duration: 0 })}
            type="button"
          >
            Show
          </button>
          <ToastRegion onDismiss={dismiss} toasts={toasts} />
        </>
      );
    }
    render(<Demo />);
    await userEvent.click(screen.getByRole('button', { name: 'Show' }));
    await userEvent.click(screen.getByRole('button', { name: 'Show' }));
    const region = screen.getByRole('region', { name: 'Notifications' });
    expect(region).toHaveAttribute('aria-live', 'polite');
    expect(screen.getAllByText('Copied')).toHaveLength(2);
    await userEvent.click(screen.getAllByRole('button', { name: 'Close' })[0]!);
    await vi.waitFor(() => expect(screen.getAllByText('Copied')).toHaveLength(1));
  });
});

describe('ToastRegion placement', () => {
  it('sits in the top corner when asked and moves into an open modal dialog', () => {
    const toasts = [
      { id: 't', tone: 'danger' as const, title: 'Not saved', children: 'Try again.' },
    ];
    const dialog = document.createElement('dialog');
    document.body.append(dialog);
    const { rerender } = render(
      <ToastRegion onDismiss={() => undefined} placement="top-end" toasts={toasts} />,
    );
    const region = () => screen.getByRole('region', { name: 'Notifications' });
    expect(region()).toHaveClass('w-toast-region--top-end');
    expect(dialog).not.toContainElement(region());
    // jsdom has no top layer: this stands in for showModal().
    vi.spyOn(dialog, 'matches').mockImplementation((selector) => selector === ':modal');
    act(() => dialog.setAttribute('open', ''));
    rerender(<ToastRegion onDismiss={() => undefined} placement="top-end" toasts={toasts} />);
    expect(dialog).toContainElement(region());
    dialog.remove();
  });
});

describe('Navbar account menu', () => {
  const props = {
    brand: <span>Brand</span>,
    links: [],
    label: 'Main',
    openLabel: 'Open menu',
    closeLabel: 'Close menu',
    language: { code: 'ES', language: 'Español', lang: 'es', onClick: () => {} },
    theme: { value: 'light' as const, label: 'Theme', onChange: () => {} },
  };

  it('replaces the CTA with a menu of profile and sign out', async () => {
    const signOut = vi.fn();
    render(
      <Navbar
        {...props}
        cta={{ href: '/contact', label: 'Contact', icon: Mail }}
        account={{
          label: 'Alex Rivera',
          items: [
            { label: 'Profile', href: '/profile' },
            { label: 'Sign out', danger: true, onSelect: signOut },
          ],
        }}
      />,
    );
    expect(screen.queryByRole('link', { name: 'Contact' })).toBeNull();
    const trigger = screen.getAllByRole('button', { name: 'Alex Rivera' })[0] as HTMLElement;
    await userEvent.click(trigger);
    const menu = screen.getAllByRole('menu', { name: 'Alex Rivera' })[0];
    expect(menu).toHaveAttribute('data-menu-list', 'end');
    expect(screen.getAllByRole('menuitem', { name: 'Profile' })[0]).toHaveAttribute(
      'href',
      '/profile',
    );
    const exit = screen.getAllByRole('menuitem', { name: 'Sign out' })[0] as HTMLElement;
    expect(exit).toHaveAttribute('data-menu-item', 'danger');
    await userEvent.click(exit);
    expect(signOut).toHaveBeenCalledOnce();
  });

  it('shows the search first, then the app status', () => {
    const { container } = render(
      <Navbar
        {...props}
        status={<IconButton icon="cloud-check" aria-label="Synced" />}
        search={<span data-testid="search" />}
        account={{ label: 'Alex Rivera', items: [] }}
      />,
    );
    const slot = container.querySelector('.w-navbar__search') as HTMLElement;
    expect(slot.firstElementChild).toBe(screen.getByTestId('search'));
    expect(slot.lastElementChild).toBe(screen.getByRole('button', { name: 'Synced' }));
  });

  it('opens the account menu from an icon button named with the account', () => {
    render(
      <Navbar
        {...props}
        account={{ label: 'Alex Rivera', items: [{ label: 'Profile', href: '/p' }] }}
      />,
    );
    const trigger = screen.getAllByRole('button', { name: 'Alex Rivera' })[0] as HTMLElement;
    expect(trigger).toHaveAttribute('data-icon-button');
    expect(trigger).toHaveAttribute('aria-haspopup', 'menu');
  });

  it('shows no icons in links or the account menu items', async () => {
    const { container } = render(
      <Navbar
        {...props}
        links={[
          { href: '/a', label: 'A' },
          { label: 'Group', items: [{ href: '/b', label: 'B' }] },
        ]}
        account={{
          label: 'Alex Rivera',
          // A JavaScript caller can still pass icons; the navbar drops them.
          items: [{ label: 'Profile', href: '/profile', icon: 'user' } as never],
        }}
      />,
    );
    await userEvent.click(screen.getAllByRole('button', { name: 'Alex Rivera' })[0] as HTMLElement);
    for (const el of [
      ...container.querySelectorAll('.w-navbar__links, .w-navbar__account [role="menu"]'),
    ]) {
      expect(el.querySelector('svg')).toBeNull();
    }
  });

  it('shows the person with avatar, name and role when given an identity', async () => {
    const { container } = render(
      <Navbar
        {...props}
        account={{
          label: 'Account',
          identity: { name: 'Alex Rivera', detail: 'Owner', src: '/alex.webp' },
          items: [{ label: 'Profile', href: '/profile' }],
        }}
      />,
    );
    const trigger = screen.getAllByRole('button', { name: 'Alex Rivera Owner' })[0] as HTMLElement;
    expect(trigger).toHaveAttribute('data-menu-identity');
    expect(trigger).toHaveAttribute('aria-haspopup', 'menu');
    expect(container.querySelector('[data-menu-identity] img')).toHaveAttribute(
      'src',
      '/alex.webp',
    );
    await userEvent.click(trigger);
    expect(trigger).toHaveAttribute('aria-expanded', 'true');
    expect(screen.getAllByRole('menuitem', { name: 'Profile' })[0]).toHaveAttribute(
      'href',
      '/profile',
    );
  });

  it('shows initials when the identity has no photo', () => {
    const { container } = render(
      <Navbar
        {...props}
        account={{ label: 'Account', identity: { name: 'Alex Rivera' }, items: [] }}
      />,
    );
    expect(container.querySelector('[data-menu-identity] > span')).toHaveTextContent('AR');
    expect(screen.getAllByRole('button', { name: 'Alex Rivera' }).length).toBeGreaterThan(0);
  });

  it('keeps the CTA when there is no account', () => {
    render(<Navbar {...props} cta={{ href: '/contact', label: 'Contact', icon: Mail }} />);
    expect(screen.getAllByRole('link', { name: 'Contact' }).length).toBeGreaterThan(0);
  });
});

describe('DateInput', () => {
  const labels = { open: 'Choose date', previousMonth: 'Previous month', nextMonth: 'Next month' };

  it('opens a styled calendar and chooses a day with the keyboard', async () => {
    const onValueChange = vi.fn();
    render(
      <DateInput
        aria-label="Due date"
        defaultValue="2026-12-15"
        labels={labels}
        locale="en-US"
        name="due"
        onValueChange={onValueChange}
      />,
    );
    const trigger = screen.getByRole('combobox', { name: /due date/i });
    expect(trigger).toHaveTextContent('Dec 15, 2026');
    await userEvent.click(trigger);
    expect(screen.getByRole('dialog')).toHaveAttribute('data-open');
    expect(screen.getByText('December 2026')).toBeInTheDocument();
    expect(document.activeElement).toHaveAccessibleName('Tuesday, December 15, 2026');
    await userEvent.keyboard('{ArrowRight}{ArrowDown}{Enter}');
    expect(onValueChange).toHaveBeenCalledWith('2026-12-23');
    expect(trigger).toHaveTextContent('Dec 23, 2026');
    expect(document.querySelector('input[name="due"]')).toHaveValue('2026-12-23');
    expect(document.activeElement).toBe(trigger);
  });

  it('moves by month and never picks a day outside min and max', async () => {
    const onValueChange = vi.fn();
    render(
      <DateInput
        aria-label="Due date"
        defaultValue="2026-12-15"
        labels={labels}
        locale="en-US"
        min="2026-12-10"
        max="2026-12-20"
        onValueChange={onValueChange}
      />,
    );
    await userEvent.click(screen.getByRole('combobox', { name: /due date/i }));
    await userEvent.click(screen.getByRole('button', { name: 'Next month' }));
    expect(screen.getByText('January 2027')).toBeInTheDocument();
    await userEvent.click(screen.getByRole('button', { name: 'Previous month' }));
    const early = screen.getByRole('button', { name: 'Saturday, December 5, 2026' });
    expect(early).toHaveAttribute('aria-disabled', 'true');
    await userEvent.click(early);
    expect(onValueChange).not.toHaveBeenCalled();
    await userEvent.keyboard('{Escape}');
    expect(screen.getByRole('dialog', { hidden: true })).not.toHaveAttribute('data-open');
  });
});
