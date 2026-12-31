import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Ellipsis, Pencil } from 'lucide-react';
import { describe, expect, it, vi } from 'vitest';
import { DropdownMenu } from '@/components/molecules/dropdown-menu';

const item = (name: string) => screen.getByRole('menuitem', { name });

function setup() {
  const edit = vi.fn();
  const remove = vi.fn();
  render(
    <DropdownMenu
      align="end"
      className="mt-2"
      data-testid="menu"
      items={[
        { label: 'Edit', icon: Pencil, onSelect: edit },
        { label: 'Share', href: '#share', disabled: true, disabledReason: 'Publish it first' },
        { label: 'Open', href: '#open' },
        { label: 'Delete', danger: true, onSelect: remove },
      ]}
      label="Post"
      variant="secondary"
    />,
  );
  return { edit, remove, button: screen.getByRole('button', { name: 'Post' }) };
}

describe('DropdownMenu', () => {
  it('opens on the first action, runs it and returns to the button (WCAG 2.4.3)', async () => {
    const { button, edit } = setup();
    expect(screen.getByTestId('menu')).toHaveClass('mt-2');
    expect(button).toHaveAttribute('aria-haspopup', 'menu');
    expect(button).toHaveAttribute('aria-expanded', 'false');
    await userEvent.click(button);
    expect(button).toHaveAttribute('aria-expanded', 'true');
    expect(screen.getByRole('menu', { name: 'Post' })).toHaveAttribute('data-menu-list', 'end');
    await waitFor(() => expect(item('Edit')).toHaveFocus());
    await userEvent.keyboard('{Enter}');
    expect(edit).toHaveBeenCalledOnce();
    expect(button).toHaveAttribute('aria-expanded', 'false');
    expect(button).toHaveFocus();
  });

  it('moves with the arrows, Home and End (WCAG 2.1.1)', async () => {
    const { button, remove } = setup();
    button.focus();
    await userEvent.keyboard('x{ArrowUp}');
    await waitFor(() => expect(item('Delete')).toHaveFocus());
    expect(item('Delete')).toHaveClass('text-danger');
    await userEvent.keyboard('{ArrowDown}');
    expect(item('Edit')).toHaveFocus();
    await userEvent.keyboard('{ArrowUp}{ArrowUp}');
    expect(item('Open')).toHaveFocus();
    await userEvent.keyboard('{Home}{ArrowDown}a');
    expect(item('Share')).toHaveFocus();
    await userEvent.keyboard('{End}{Enter}');
    expect(remove).toHaveBeenCalledOnce();
  });

  it('keeps a disabled action reachable and says why (WCAG 4.1.2)', async () => {
    const { button } = setup();
    await userEvent.click(button);
    const share = item('Share');
    expect(share).not.toHaveAttribute('href');
    expect(share).toHaveAttribute('aria-disabled', 'true');
    expect(share).toHaveAccessibleDescription('Publish it first');
    await userEvent.click(share);
    expect(button).toHaveAttribute('aria-expanded', 'true');
  });

  it('closes with Escape, Tab, a click outside, a link and the button', async () => {
    const { button } = setup();
    const expanded = (value: string) => expect(button).toHaveAttribute('aria-expanded', value);
    await userEvent.click(button);
    await waitFor(() => expect(item('Edit')).toHaveFocus());
    await userEvent.keyboard('{Escape}');
    expanded('false');
    expect(button).toHaveFocus();
    await userEvent.keyboard('{ArrowDown}');
    await waitFor(() => expect(item('Edit')).toHaveFocus());
    await userEvent.keyboard('{Tab}');
    expanded('false');
    await userEvent.click(button);
    fireEvent.mouseDown(screen.getByRole('menu'));
    expanded('true');
    fireEvent.mouseDown(document.body);
    expanded('false');
    await userEvent.click(button);
    await userEvent.click(item('Open'));
    expanded('false');
    await userEvent.click(button);
    await userEvent.click(button);
    expanded('false');
  });

  it('can start open without taking the focus', () => {
    render(<DropdownMenu defaultOpen items={[{ label: 'Edit' }]} label="Actions" />);
    expect(screen.getByRole('button')).toHaveAttribute('aria-expanded', 'true');
    expect(document.body).toHaveFocus();
  });

  it('names a button with only an icon', () => {
    render(<DropdownMenu icon={Ellipsis} iconOnly items={[{ label: 'Edit' }]} label="Actions" />);
    expect(screen.getByRole('button', { name: 'Actions' })).toBeInTheDocument();
  });

  it('shows the person as the button', () => {
    const { container, rerender } = render(
      <DropdownMenu
        identity={{ name: 'Ana Torres', detail: 'Owner', src: '/ana.webp' }}
        items={[{ label: 'Sign out' }]}
        label="Account"
      />,
    );
    expect(screen.getByRole('button', { name: 'Ana Torres Owner' })).toBeInTheDocument();
    expect(container.querySelector('img')).toHaveAttribute('src', '/ana.webp');
    rerender(
      <DropdownMenu
        identity={{ name: 'Ana Torres' }}
        items={[{ label: 'Sign out' }]}
        label="Account"
      />,
    );
    expect(screen.getByRole('button', { name: 'Ana Torres' })).toHaveTextContent('AT');
  });
});
