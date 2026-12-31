import { fireEvent, render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { CloudUpload, Mail } from 'lucide-react';
import { describe, expect, it, vi } from 'vitest';
import { IconButton } from '@/components/atoms/icon-button';
import { Navbar } from '@/components/organisms/navbar';

const props = {
  brand: <span>Brand</span>,
  links: [],
  label: 'Main',
  openLabel: 'Open menu',
  closeLabel: 'Close menu',
  language: { code: 'ES', language: 'Español', lang: 'es', onClick: () => {} },
  theme: { value: 'light' as const, label: 'Theme', onChange: () => {} },
};
const links = [
  { href: '#a', label: 'Services', current: true },
  { label: 'Products', items: [{ href: '#b', label: 'Alpha' }] },
];

describe('Navbar', () => {
  it('replaces the main button with a menu of profile and sign out', async () => {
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
        status={<IconButton icon={CloudUpload} aria-label="Synced" />}
        search={<span data-testid="search" />}
        account={{ label: 'Alex Rivera', items: [] }}
      />,
    );
    const slot = container.querySelector('[data-navbar-tools]') as HTMLElement;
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
    for (const el of [...container.querySelectorAll('nav > ul, [role="menu"]')]) {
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

  it('keeps the main button when there is no account', () => {
    render(<Navbar {...props} cta={{ href: '/contact', label: 'Contact', icon: Mail }} />);
    expect(screen.getAllByRole('link', { name: 'Contact' }).length).toBeGreaterThan(0);
  });

  it('is a banner with a named navigation and a list of pages (WCAG 1.3.1)', () => {
    render(<Navbar {...props} links={links} />);
    expect(screen.getByRole('banner')).toBeInTheDocument();
    const nav = within(screen.getByRole('navigation', { name: 'Main' }));
    expect(nav.getAllByRole('list')[0]!.children).toHaveLength(2);
  });

  it('closes with Escape and gives the focus back (WCAG 2.1.1)', async () => {
    render(<Navbar {...props} links={links} />);
    await userEvent.click(screen.getByRole('button', { name: 'Open menu' }));
    fireEvent.keyDown(document, { key: 'a' });
    expect(screen.getByRole('button', { name: 'Close menu' })).toBeInTheDocument();
    fireEvent.keyDown(document, { key: 'Escape' });
    expect(screen.getByRole('button', { name: 'Open menu' })).toHaveFocus();
  });

  it('says whether it is open and which page is in view (WCAG 4.1.2)', async () => {
    render(<Navbar {...props} links={links} defaultOpen />);
    const toggle = screen.getByRole('button', { name: 'Close menu' });
    expect(toggle).toHaveAttribute('aria-expanded', 'true');
    const page = screen.getByRole('link', { name: 'Services' });
    expect(page).toHaveAttribute('aria-current', 'page');
    await userEvent.click(page);
    expect(toggle).toHaveAttribute('aria-expanded', 'false');
    await userEvent.click(toggle);
    await userEvent.click(screen.getByRole('button', { name: 'Products' }));
    await userEvent.click(screen.getByRole('menuitem', { name: 'Alpha' }));
    expect(toggle).toHaveAttribute('aria-expanded', 'false');
  });

  it('closes when the person chooses something in it', async () => {
    const onSelect = vi.fn();
    const { rerender } = render(
      <Navbar
        {...props}
        defaultOpen
        account={{ label: 'Ana', items: [{ label: 'Sign out', onSelect }, { label: 'Help' }] }}
      />,
    );
    const nav = within(screen.getByRole('navigation', { name: 'Main' }));
    await userEvent.click(nav.getByRole('button', { name: 'Ana' }));
    await userEvent.click(nav.getByRole('menuitem', { name: 'Sign out' }));
    expect(onSelect).toHaveBeenCalledOnce();
    expect(screen.getByRole('button', { name: 'Open menu' })).toBeInTheDocument();
    rerender(<Navbar {...props} cta={{ href: '#c', label: 'Contact', icon: Mail }} />);
    await userEvent.click(screen.getByRole('button', { name: 'Open menu' }));
    await userEvent.click(nav.getByRole('link', { name: 'Contact' }));
    expect(screen.getByRole('button', { name: 'Open menu' })).toBeInTheDocument();
  });

  it('takes ref and native attributes', () => {
    const ref = vi.fn();
    const { container } = render(
      <Navbar {...props} ref={ref} className="extra" data-testid="root" />,
    );
    expect(ref).toHaveBeenCalledWith(container.firstElementChild);
    expect(screen.getByTestId('root')).toHaveClass('extra');
  });
});
