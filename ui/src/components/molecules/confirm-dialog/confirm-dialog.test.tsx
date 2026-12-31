import { fireEvent, render, screen } from '@testing-library/react';
import { Send } from 'lucide-react';
import { describe, expect, it, vi } from 'vitest';
import { ConfirmDialog, type ConfirmDialogProps } from '@/components/molecules/confirm-dialog';

function setup(props: Partial<ConfirmDialogProps> = {}) {
  const onClose = vi.fn();
  const onConfirm = vi.fn();
  render(
    <ConfirmDialog
      cancelLabel="Cancel"
      confirmLabel="Delete"
      onClose={onClose}
      onConfirm={onConfirm}
      open
      title="Delete Agenda?"
      {...props}
    />,
  );
  const button = (name: string) => screen.getByRole('button', { hidden: true, name });
  return { button, onClose, onConfirm };
}

describe('ConfirmDialog', () => {
  it('confirms or goes back, and leaves the closing to the product (WCAG 3.3.4)', () => {
    const { button, onClose, onConfirm } = setup({
      children: 'Its tasks go with it.',
      tone: 'danger',
    });
    expect(screen.getByText('Its tasks go with it.')).toBeInTheDocument();
    expect(button('Delete')).toHaveAttribute('data-button', 'danger');
    fireEvent.click(button('Delete'));
    expect(onConfirm).toHaveBeenCalledOnce();
    expect(onClose).not.toHaveBeenCalled();
    fireEvent.click(button('Cancel'));
    expect(onClose).toHaveBeenCalledOnce();
  });

  it('is described by what will happen (WCAG 4.1.2)', () => {
    const { button } = setup({
      confirmIcon: Send,
      description: 'Clients get it.',
      children: 'More',
    });
    expect(screen.getByRole('dialog', { hidden: true })).toHaveAccessibleDescription(
      'Clients get it.',
    );
    expect(button('Delete')).toHaveAttribute('data-button', 'primary');
  });

  it('waits while the action runs and says so (WCAG 4.1.3)', () => {
    const { button, onConfirm } = setup({ loading: true });
    expect(button('Delete')).toHaveAccessibleDescription('Delete');
    expect(button('Delete')).toHaveAttribute('aria-busy', 'true');
    fireEvent.click(button('Delete'));
    expect(onConfirm).not.toHaveBeenCalled();
  });

  it('takes its own reason to wait', () => {
    const { button } = setup({ loading: true, loadingReason: 'Deleting Agenda' });
    expect(button('Delete')).toHaveAccessibleDescription('Deleting Agenda');
  });
});
