import { act, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { Toast } from '@/components/molecules/toast';

const box = () => document.querySelector('[data-toast]')!;

beforeEach(() => {
  vi.useFakeTimers();
});
afterEach(() => {
  vi.useRealTimers();
});

describe('Toast', () => {
  it('leaves on its own, and waits while a person points at it or uses it (WCAG 2.1.1)', () => {
    const onClose = vi.fn();
    render(
      <Toast className="mt-2" closeLabel="Close" onClose={onClose} title="Saved">
        Your changes are in.
      </Toast>,
    );
    expect(box()).toHaveAttribute('data-toast', 'success');
    expect(box()).toHaveClass('mt-2');
    expect(box()).toHaveTextContent('Your changes are in.');
    act(() => vi.advanceTimersByTime(3000));
    fireEvent.mouseEnter(box());
    act(() => vi.advanceTimersByTime(10000));
    expect(onClose).not.toHaveBeenCalled();
    fireEvent.focusIn(box());
    fireEvent.mouseLeave(box());
    act(() => vi.advanceTimersByTime(5000));
    expect(box()).toHaveAttribute('data-leaving');
    act(() => vi.advanceTimersByTime(200));
    expect(onClose).toHaveBeenCalledOnce();
  });

  it('goes on waiting while the pointer is still over it', () => {
    const onClose = vi.fn();
    render(<Toast closeLabel="Close" onClose={onClose} title="Saved" />);
    vi.spyOn(box(), 'matches').mockReturnValue(true);
    fireEvent.focusIn(box());
    fireEvent.focusOut(box());
    act(() => vi.advanceTimersByTime(20000));
    expect(onClose).not.toHaveBeenCalled();
  });

  it('says a failure at once and keeps it until it is closed (WCAG 4.1.3)', () => {
    const onClose = vi.fn();
    render(<Toast closeLabel="Close" onClose={onClose} title="Not sent" tone="danger" />);
    expect(screen.getByRole('alert')).toHaveTextContent('Not sent');
    act(() => vi.advanceTimersByTime(60000));
    expect(onClose).not.toHaveBeenCalled();
    fireEvent.click(screen.getByRole('button', { name: 'Close' }));
    act(() => vi.advanceTimersByTime(200));
    expect(onClose).toHaveBeenCalledOnce();
  });

  it('names what happened in words, not only with its colour (WCAG 1.4.1)', () => {
    render(
      <Toast
        closeLabel="Close"
        duration={0}
        onClose={() => undefined}
        title="Payment pending"
        tone="warning"
      />,
    );
    expect(screen.getByText('Payment pending')).toBeInTheDocument();
    expect(box()).toHaveClass('border-s-warning');
  });
});
