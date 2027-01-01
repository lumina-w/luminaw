import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { Composer, type ComposerProps } from '@/components/molecules/composer';

const base = { emptyReason: 'Write first', label: 'Message', sendLabel: 'Send' };

function setup(props: Partial<ComposerProps> = {}) {
  const onSend = vi.fn();
  render(<Composer {...base} className="mt-2" onSend={onSend} {...(props as object)} />);
  return {
    onSend,
    field: screen.getByRole('textbox', { name: 'Message' }),
    button: screen.getByRole('button', { name: 'Send' }),
  };
}

describe('Composer', () => {
  it('sends with Enter and breaks the line with Shift and Enter (WCAG 2.1.1)', async () => {
    const { field, onSend } = setup();
    expect(document.querySelector('[data-composer]')).toHaveClass('mt-2');
    await userEvent.type(field, 'Hello{Shift>}{Enter}{/Shift}there ');
    expect(onSend).not.toHaveBeenCalled();
    await userEvent.type(field, '{Enter}');
    expect(onSend).toHaveBeenCalledWith('Hello\nthere');
    expect(field).toHaveValue('');
  });

  it('sends with the button, and not while a suggestion is being chosen', async () => {
    const { button, field, onSend } = setup();
    await userEvent.type(field, 'Hello');
    fireEvent.keyDown(field, { key: 'Enter', isComposing: true });
    expect(onSend).not.toHaveBeenCalled();
    await userEvent.click(button);
    expect(onSend).toHaveBeenCalledWith('Hello');
  });

  it('says why it does not send while it is empty (WCAG 3.3.2, 4.1.2)', async () => {
    const { button, field, onSend } = setup();
    expect(button).toHaveAccessibleDescription('Write first');
    await userEvent.type(field, '   {Enter}');
    expect(onSend).not.toHaveBeenCalled();
  });

  it('waits while it sends and stops when it is disabled', async () => {
    const { button, field, onSend } = setup({ loading: true, loadingReason: 'Sending' });
    await userEvent.type(field, 'Hello{Enter}');
    expect(onSend).not.toHaveBeenCalled();
    expect(button).toHaveAccessibleDescription('Sending');
  });

  it('keeps the text until a promise resolves, and when it fails', async () => {
    const onSend = vi
      .fn()
      .mockResolvedValueOnce(false)
      .mockRejectedValueOnce(new Error('offline'))
      .mockResolvedValueOnce(undefined);
    render(<Composer {...base} onSend={onSend} />);
    const field = screen.getByRole('textbox', { name: 'Message' });
    await userEvent.type(field, 'Hello{Enter}');
    expect(field).toHaveValue('Hello');
    await userEvent.type(field, '{Enter}');
    expect(field).toHaveValue('Hello');
    await userEvent.type(field, '{Enter}');
    await waitFor(() => expect(field).toHaveValue(''));
    expect(onSend).toHaveBeenCalledTimes(3);
  });

  it('says why nobody can write', () => {
    const { button, field } = setup({ disabled: true, disabledReason: 'Closed' });
    expect(field).toHaveAccessibleDescription('Closed');
    expect(button).toHaveAccessibleDescription('Closed');
  });
});
