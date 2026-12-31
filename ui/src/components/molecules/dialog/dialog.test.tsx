import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { Dialog, type DialogProps } from '@/components/molecules/dialog';

function setup(props: Partial<DialogProps> = {}) {
  const onClose = vi.fn();
  const view = render(
    <Dialog onClose={onClose} open title="Edit the profile" {...props}>
      <p>Body</p>
    </Dialog>,
  );
  const dialog = screen.getByRole('dialog', { hidden: true });
  dialog.getBoundingClientRect = () =>
    ({ left: 100, right: 300, top: 100, bottom: 300, width: 200, height: 200 }) as DOMRect;
  return { ...view, dialog, onClose };
}
const outside = { clientX: 20, clientY: 20 };
const inside = { clientX: 150, clientY: 150 };

describe('Dialog', () => {
  it('takes its name from the title and its description from the text (WCAG 1.3.1, 4.1.2)', () => {
    const { dialog } = setup({
      actions: <button type="button">Save</button>,
      className: 'mt-2',
      description: 'Only you see it.',
    });
    expect(dialog).toHaveAccessibleName('Edit the profile');
    expect(dialog).toHaveAccessibleDescription('Only you see it.');
    expect(dialog).toHaveClass('mt-2', 'p-6');
    expect(dialog.querySelector('[data-dialog-actions]')).toHaveTextContent('Save');
    expect(screen.queryByRole('button', { hidden: true, name: 'Close' })).toBeNull();
  });

  it('opens over the page and closes when it is told (WCAG 2.4.3)', () => {
    const showModal = vi.spyOn(HTMLDialogElement.prototype, 'showModal');
    const close = vi.spyOn(HTMLDialogElement.prototype, 'close');
    const { dialog, onClose, rerender } = setup();
    expect(showModal).toHaveBeenCalledOnce();
    dialog.setAttribute('open', '');
    rerender(<Dialog onClose={onClose} open={false} title="Edit the profile" />);
    expect(close).toHaveBeenCalledOnce();
    showModal.mockRestore();
    close.mockRestore();
  });

  it('asks to close with Escape and with its button (WCAG 2.1.2)', () => {
    const { dialog, onClose } = setup({ closeLabel: 'Close', size: 'sm' });
    expect(dialog).toHaveAttribute('data-dialog', 'sm');
    fireEvent(dialog, new Event('cancel', { cancelable: true }));
    expect(onClose).toHaveBeenCalledOnce();
    fireEvent.click(screen.getByRole('button', { hidden: true, name: 'Close' }));
    expect(onClose).toHaveBeenCalledTimes(2);
  });

  it('asks to close on a click outside', () => {
    const { dialog, onClose } = setup();
    fireEvent.mouseDown(dialog, outside);
    fireEvent.click(dialog, outside);
    expect(onClose).toHaveBeenCalledOnce();
  });

  it('stays open on a click inside, or on a press that starts inside and ends outside', () => {
    const { dialog, onClose } = setup();
    fireEvent.mouseDown(dialog, inside);
    fireEvent.click(dialog, inside);
    fireEvent.mouseDown(screen.getByText('Body'), inside);
    fireEvent.click(screen.getByText('Body'), inside);
    fireEvent.mouseDown(dialog, inside);
    fireEvent.click(dialog, outside);
    expect(onClose).not.toHaveBeenCalled();
  });

  it('can show in its place for the documentation', () => {
    const showModal = vi.spyOn(HTMLDialogElement.prototype, 'showModal');
    const { dialog } = setup({ inline: true });
    expect(dialog).toHaveAttribute('open');
    expect(showModal).not.toHaveBeenCalled();
    showModal.mockRestore();
  });
});
