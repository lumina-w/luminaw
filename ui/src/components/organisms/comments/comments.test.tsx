import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { Comments, type CommentsProps } from '@/components/organisms/comments';

const props: CommentsProps = {
  title: 'Comments',
  labels: {
    reply: 'Reply',
    replyField: 'Your reply',
    field: 'Your comment',
    send: 'Send',
    emptyReason: 'Write first',
    cancel: 'Cancel',
  },
  items: [
    {
      id: 'a',
      author: { name: 'Luis', href: '/luis' },
      time: 'now',
      body: 'Question',
      replies: [{ id: 'b', author: { name: 'Ana' }, time: 'now', body: 'Answer', actions: 'Like' }],
    },
  ],
};

describe('Comments', () => {
  it('nests lists of articles with the name of their author (WCAG 1.3.1)', () => {
    const { container, rerender } = render(<Comments {...props} />);
    expect(screen.getByRole('article', { name: 'Ana' })).toHaveTextContent('Answer');
    expect(screen.getByRole('link', { name: 'Luis' })).toHaveAttribute('href', '/luis');
    expect(container.querySelector('ol ol')).toHaveAttribute('data-replies', 'nested');
    rerender(<Comments {...props} maxDepth={1} />);
    expect(container.querySelector('ol ol')).toHaveAttribute('data-replies', 'flat');
  });

  it('says whether the field of an answer is open and sends it (WCAG 4.1.2)', async () => {
    const onReply = vi.fn();
    render(<Comments {...props} onReply={onReply} />);
    const [reply] = screen.getAllByRole('button', { name: 'Reply' });
    expect(reply).toHaveAttribute('aria-expanded', 'false');
    await userEvent.click(reply!);
    expect(reply).toHaveAttribute('aria-expanded', 'true');
    expect(reply).toHaveTextContent('Cancel');
    await userEvent.type(screen.getByRole('textbox', { name: 'Your reply' }), 'Thanks');
    await userEvent.click(screen.getByRole('button', { name: 'Send' }));
    expect(onReply).toHaveBeenCalledWith('a', 'Thanks');
    expect(screen.queryByRole('textbox')).toBeNull();
  });

  it('sends a new comment', async () => {
    const onSubmit = vi.fn();
    render(<Comments {...props} onSubmit={onSubmit} />);
    await userEvent.type(screen.getByRole('textbox', { name: 'Your comment' }), 'Hi');
    await userEvent.click(screen.getByRole('button', { name: 'Send' }));
    expect(onSubmit).toHaveBeenCalledWith('Hi');
  });

  it('shows the messages for no account and no comments', () => {
    render(<Comments {...props} items={[]} empty={<p>None yet</p>} signedOut={<p>Sign in</p>} />);
    expect(screen.getByText('None yet')).toBeVisible();
    expect(screen.getByText('Sign in')).toBeVisible();
    expect(screen.queryByRole('button')).toBeNull();
  });

  it('takes ref and native attributes', () => {
    const ref = vi.fn();
    const { container } = render(
      <Comments {...props} ref={ref} className="extra" data-testid="root" />,
    );
    expect(ref).toHaveBeenCalledWith(container.firstElementChild);
    expect(screen.getByTestId('root')).toHaveClass('extra');
  });
});
