import { act, render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { ToastRegion, useToasts } from '@/components/molecules/toast-region';

const texts = { closeLabel: 'Close', label: 'Notifications' };
const region = () => screen.getByRole('region', { name: 'Notifications' });

describe('ToastRegion', () => {
  it('stacks what the hook adds and announces it without moving the focus (WCAG 4.1.3)', async () => {
    function Demo() {
      const { dismiss, show, toasts } = useToasts();
      return (
        <>
          <button onClick={() => show({ duration: 0, title: 'Copied' })} type="button">
            Show
          </button>
          <ToastRegion {...texts} onDismiss={dismiss} toasts={toasts} />
        </>
      );
    }
    render(<Demo />);
    const button = screen.getByRole('button', { name: 'Show' });
    await userEvent.click(button);
    await userEvent.click(button);
    expect(region()).toHaveAttribute('aria-live', 'polite');
    expect(button).toHaveFocus();
    expect(screen.getAllByText('Copied')).toHaveLength(2);
    await userEvent.click(screen.getAllByRole('button', { name: 'Close' })[0]!);
    await waitFor(() => expect(screen.getAllByText('Copied')).toHaveLength(1));
  });

  it('is a named region in the corner asked (WCAG 1.3.1)', () => {
    const { rerender } = render(
      <ToastRegion {...texts} className="mt-2" onDismiss={() => undefined} toasts={[]} />,
    );
    expect(region()).toHaveAttribute('data-toast-region', 'bottom-end');
    expect(region()).toHaveClass('mt-2');
    rerender(
      <ToastRegion {...texts} onDismiss={() => undefined} placement="top-end" toasts={[]} />,
    );
    expect(region()).toHaveAttribute('data-toast-region', 'top-end');
  });

  it('moves into the modal dialog that is open, where it can be reached (WCAG 2.1.1)', async () => {
    const dialog = document.createElement('dialog');
    document.body.append(dialog);
    // The test browser has no top layer: this stands in for a modal opening.
    vi.spyOn(dialog, 'matches').mockImplementation((selector) => selector === ':modal');
    render(
      <ToastRegion
        {...texts}
        onDismiss={() => undefined}
        toasts={[{ id: 't', title: 'Not saved', tone: 'danger' }]}
      />,
    );
    expect(dialog).not.toContainElement(region());
    act(() => dialog.setAttribute('open', ''));
    await waitFor(() => expect(dialog).toContainElement(region()));
    act(() => dialog.removeAttribute('open'));
    await waitFor(() => expect(dialog).not.toContainElement(region()));
    dialog.remove();
  });
});
