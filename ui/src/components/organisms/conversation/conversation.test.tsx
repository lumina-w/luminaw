import { render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { Conversation } from '@/components/organisms/conversation';

const messages = [
  { id: '1', author: 'Luis', time: '10:02', body: 'Hello' },
  { id: '2', author: 'Ana', own: true, time: '10:05', body: 'Hi', status: 'Sent' },
];

describe('Conversation', () => {
  it('has an article per message with its author (WCAG 1.3.1)', () => {
    render(<Conversation label="Chat" messages={messages} />);
    expect(screen.getByRole('region', { name: 'Chat' })).toBeInTheDocument();
    expect(screen.getByRole('article', { name: 'Luis' })).not.toHaveAttribute('data-own');
    expect(screen.getByRole('article', { name: 'Ana' })).toHaveAttribute('data-own');
    expect(screen.getByText('Sent')).toBeVisible();
  });

  it('takes the focus so the arrow keys scroll it (WCAG 2.1.1)', () => {
    render(<Conversation label="Chat" messages={messages} />);
    expect(screen.getByRole('log')).toHaveAttribute('tabindex', '0');
  });

  it('adds each new message to a live log (WCAG 4.1.3)', () => {
    const { rerender } = render(<Conversation label="Chat" messages={messages} typing="Writing" />);
    const log = screen.getByRole('log', { name: 'Chat' });
    expect(log).toHaveTextContent('Writing');
    rerender(
      <Conversation
        label="Chat"
        messages={[...messages, { id: '3', author: 'Luis', time: '10:06', body: 'Great' }]}
      />,
    );
    expect(log).toHaveTextContent('Great');
  });

  it('keeps the last message in view', () => {
    const { rerender } = render(<Conversation label="Chat" messages={messages} />);
    const log = screen.getByRole('log');
    Object.defineProperty(log, 'scrollHeight', { configurable: true, value: 500 });
    log.scrollTop = 0;
    rerender(<Conversation label="Chat" messages={[...messages]} />);
    expect(log.scrollTop).toBe(0);
    rerender(
      <Conversation
        label="Chat"
        messages={[...messages, { id: '3', author: 'Luis', time: '10:06', body: 'Great' }]}
      />,
    );
    expect(log.scrollTop).toBe(500);
  });

  it('shows the field, and what goes with no messages', () => {
    render(<Conversation label="Chat" messages={[]} empty={<p>None</p>} composer={<p>Field</p>} />);
    expect(screen.getByText('None')).toBeVisible();
    expect(screen.getByText('Field')).toBeVisible();
  });

  it('takes ref and native attributes', () => {
    const ref = vi.fn();
    const { container } = render(
      <Conversation
        label="Chat"
        messages={messages}
        ref={ref}
        className="extra"
        data-testid="root"
      />,
    );
    expect(ref).toHaveBeenCalledWith(container.firstElementChild);
    expect(screen.getByTestId('root')).toHaveClass('extra');
  });
});
