import { fireEvent, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { ModuleSearch, type ModuleSearchProps } from '@/components/organisms/module-search';

const onProfile = vi.fn();
const props: ModuleSearchProps = {
  label: 'Search the app',
  placeholder: 'Go to a module',
  resultsLabel: 'Results',
  emptyTitle: (query) => `Nothing matches "${query}"`,
  items: [
    { id: 'products', label: 'Products', category: 'Module', href: '/products', primary: true },
    { id: 'clients', label: 'Clients', category: 'Module', href: '/clients', primary: true },
    { id: 'audit', label: 'Governance > Audit log', href: '/audit', keywords: 'historial' },
    { id: 'profile', label: 'Profile', primary: true, onSelect: onProfile },
  ],
};

const dialog = () => screen.getByRole('dialog', { hidden: true });

describe('ModuleSearch', () => {
  it('opens from the icon button and lists the primary items', async () => {
    render(<ModuleSearch {...props} />);
    expect(dialog()).not.toHaveAttribute('open');
    await userEvent.click(screen.getByRole('button', { name: 'Search the app' }));
    expect(dialog()).toHaveAttribute('open');
    const options = screen.getAllByRole('option').map((option) => option.textContent);
    expect(options).toEqual(['ProductsModule', 'ClientsModule', 'Profile']);
  });

  it('filters ignoring accents and case, and matches keywords', async () => {
    render(<ModuleSearch {...props} />);
    await userEvent.click(screen.getByRole('button', { name: 'Search the app' }));
    await userEvent.type(screen.getByRole('combobox'), 'HISTÓRIAL');
    expect(screen.getAllByRole('option')).toHaveLength(1);
    expect(screen.getByRole('option')).toHaveAttribute('href', '/audit');
  });

  it('moves with the arrows and runs the one in focus with Enter (WCAG 2.1.1, 4.1.2)', async () => {
    render(<ModuleSearch {...props} />);
    await userEvent.click(screen.getByRole('button', { name: 'Search the app' }));
    const input = screen.getByRole('combobox');
    await userEvent.keyboard('{ArrowUp}');
    const active = screen.getByRole('option', { selected: true });
    expect(active).toHaveTextContent('Profile');
    expect(input).toHaveAttribute('aria-activedescendant', active.id);
    await userEvent.keyboard('{Enter}');
    expect(onProfile).toHaveBeenCalledOnce();
    expect(dialog()).not.toHaveAttribute('open');
  });

  it('announces that nothing matches (WCAG 4.1.3)', async () => {
    render(<ModuleSearch {...props} />);
    await userEvent.click(screen.getByRole('button', { name: 'Search the app' }));
    await userEvent.type(screen.getByRole('combobox'), 'zzz');
    expect(screen.queryByRole('option')).toBeNull();
    expect(screen.getByRole('status')).toHaveTextContent('Nothing matches "zzz"');
  });

  it('toggles with Ctrl+K unless the shortcut is off', () => {
    const { unmount } = render(<ModuleSearch {...props} />);
    fireEvent.keyDown(window, { key: 'k', ctrlKey: true });
    expect(dialog()).toHaveAttribute('open');
    fireEvent.keyDown(window, { key: 'k', ctrlKey: true });
    expect(dialog()).not.toHaveAttribute('open');
    unmount();
    render(<ModuleSearch {...props} shortcut={false} />);
    fireEvent.keyDown(window, { key: 'k', ctrlKey: true });
    expect(dialog()).not.toHaveAttribute('open');
  });

  it('opens a result as a link, follows the pointer and closes with Escape', async () => {
    render(<ModuleSearch {...props} />);
    await userEvent.click(screen.getByRole('button', { name: 'Search the app' }));
    await userEvent.keyboard('{ArrowDown}');
    expect(screen.getByRole('option', { selected: true })).toHaveTextContent('Clients');
    const first = screen.getByRole('option', { name: /Products/ });
    await userEvent.hover(first);
    expect(first).toHaveAttribute('aria-selected', 'true');
    fireEvent.click(first);
    expect(dialog()).not.toHaveAttribute('open');
    await userEvent.click(screen.getByRole('button', { name: 'Search the app' }));
    fireEvent(dialog(), new Event('cancel', { cancelable: true }));
    expect(dialog()).not.toHaveAttribute('open');
  });

  it('shows every item when none is primary', () => {
    const items = props.items.map((item) => ({ ...item, primary: undefined }));
    render(<ModuleSearch {...props} items={items} inline />);
    expect(screen.getAllByRole('option')).toHaveLength(4);
  });

  it('takes ref and native attributes', () => {
    const ref = vi.fn();
    const { container } = render(
      <ModuleSearch {...props} ref={ref} className="extra" data-testid="root" />,
    );
    expect(ref).toHaveBeenCalledWith(container.firstElementChild);
    expect(screen.getByTestId('root')).toHaveClass('extra');
  });
});
