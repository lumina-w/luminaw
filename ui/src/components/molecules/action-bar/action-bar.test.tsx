import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Check, Pencil, Trash2 } from 'lucide-react';
import { describe, expect, it, vi } from 'vitest';
import { ActionBar, type ActionBarAction } from '@/components/molecules/action-bar';

const approve: ActionBarAction = { id: 'approve', label: 'Approve', icon: Check };
const edit: ActionBarAction = { id: 'edit', label: 'Edit', icon: Pencil };
const remove: ActionBarAction = { id: 'delete', label: 'Delete', icon: Trash2, tone: 'danger' };

function show(actions: ActionBarAction[], visible?: number) {
  render(
    <ActionBar
      actions={actions}
      className="mt-2"
      label="Proposal"
      moreLabel="More"
      visible={visible}
    />,
  );
  return screen.getByRole('group', { name: 'Proposal' });
}

describe('ActionBar', () => {
  it('is a named group with the main action at the end (WCAG 1.3.1)', async () => {
    const onSelect = vi.fn();
    const bar = show([{ ...approve, onSelect }, edit]);
    expect(bar).toHaveClass('mt-2');
    expect(Array.from(bar.querySelectorAll('button'), (button) => button.textContent)).toEqual([
      'Edit',
      'Approve',
    ]);
    const main = screen.getByRole('button', { name: 'Approve' });
    expect(main).toHaveAttribute('data-button', 'primary');
    expect(screen.getByRole('button', { name: 'Edit' })).toHaveAttribute(
      'data-button',
      'secondary',
    );
    await userEvent.click(main);
    expect(onSelect).toHaveBeenCalledOnce();
  });

  it('puts the actions that do not fit in a menu (WCAG 2.1.1)', async () => {
    const onSelect = vi.fn();
    show(
      [
        approve,
        { ...remove, onSelect },
        { ...edit, disabled: true, disabledReason: 'Already sent' },
      ],
      1,
    );
    expect(screen.queryByRole('button', { name: 'Delete' })).toBeNull();
    await userEvent.click(screen.getByRole('button', { name: 'More' }));
    expect(screen.getByRole('menuitem', { name: 'Edit' })).toHaveAccessibleDescription(
      'Already sent',
    );
    await userEvent.click(screen.getByRole('menuitem', { name: 'Delete' }));
    expect(onSelect).toHaveBeenCalledOnce();
  });

  it('fills an action that deletes only when it leads', () => {
    show([remove, edit]);
    expect(screen.getByRole('button', { name: 'Delete' })).toHaveAttribute('data-button', 'danger');
  });

  it('keeps an action that deletes quiet after the main one', () => {
    show([edit, remove]);
    expect(screen.getByRole('button', { name: 'Delete' })).toHaveAttribute(
      'data-button',
      'dangerGhost',
    );
  });

  it('says why an action waits or cannot run (WCAG 4.1.2)', () => {
    show([
      { ...approve, loading: true },
      { ...edit, loading: true, loadingReason: 'Opening' },
      { ...remove, disabled: true, disabledReason: 'Already sent' },
    ]);
    expect(screen.getByRole('button', { name: 'Approve' })).toHaveAccessibleDescription('Approve');
    expect(screen.getByRole('button', { name: 'Edit' })).toHaveAccessibleDescription('Opening');
    expect(screen.getByRole('button', { name: 'Delete' })).toHaveAccessibleDescription(
      'Already sent',
    );
  });

  it('takes links and lines up with the end', () => {
    render(
      <ActionBar
        actions={[{ ...edit, href: '/edit' }]}
        align="end"
        label="Post"
        moreLabel="More"
      />,
    );
    expect(screen.getByRole('link', { name: 'Edit' })).toHaveAttribute('href', '/edit');
    expect(screen.getByRole('group', { name: 'Post' })).toHaveClass('justify-end');
  });
});
