import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { NotificationList } from '@/components/organisms/notification-list';

const items = [
  { id: '1', title: 'Paid', body: 'Invoice 4', time: 'Now', unread: true, urgent: true },
  { id: '2', title: 'Closed', time: 'Yesterday', href: '#2' },
];

describe('NotificationList', () => {
  it('is a list with a name (WCAG 1.3.1)', () => {
    render(<NotificationList label="News" unreadLabel="New" items={items} />);
    expect(screen.getByRole('list', { name: 'News' })).toBeInTheDocument();
    expect(screen.getAllByRole('listitem')).toHaveLength(2);
    expect(screen.queryByRole('button')).toBeNull();
  });

  it('says in words what is new and urgent (WCAG 1.4.1)', () => {
    const onOpen = vi.fn();
    render(
      <NotificationList
        label="News"
        unreadLabel="New"
        urgentLabel="Urgent"
        items={items}
        onOpen={onOpen}
      />,
    );
    fireEvent.click(screen.getByRole('button', { name: /New.*Urgent.*Paid/ }));
    expect(onOpen).toHaveBeenCalledExactlyOnceWith('1');
    expect(document.querySelectorAll('[data-unread]')).toHaveLength(1);
  });

  it('names the link with what happened (WCAG 2.4.4)', () => {
    const onOpen = vi.fn();
    const { rerender } = render(
      <NotificationList label="News" unreadLabel="New" items={items} onOpen={onOpen} />,
    );
    const link = screen.getByRole('link', { name: /^Closed/ });
    expect(link).toHaveAttribute('href', '#2');
    fireEvent.click(link);
    expect(onOpen).toHaveBeenCalledExactlyOnceWith('2');
    rerender(<NotificationList label="News" unreadLabel="New" items={items} />);
    fireEvent.click(screen.getByRole('link', { name: /^Closed/ }));
    expect(onOpen).toHaveBeenCalledOnce();
  });

  it('shows what takes its place with nothing new', () => {
    render(<NotificationList label="News" unreadLabel="New" items={[]} empty="Nothing" />);
    expect(screen.getByText('Nothing')).toBeVisible();
  });

  it('takes ref and native attributes', () => {
    const ref = vi.fn();
    const { container } = render(
      <NotificationList
        label="News"
        unreadLabel="New"
        items={items}
        ref={ref}
        className="extra"
        data-testid="root"
      />,
    );
    expect(ref).toHaveBeenCalledWith(container.firstElementChild);
    expect(screen.getByTestId('root')).toHaveClass('extra');
  });
});
