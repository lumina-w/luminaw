import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { ApprovalItem } from '@/components/molecules/approval-item';

const labels = { approveLabel: 'Approve', rejectLabel: 'Reject' };

describe('ApprovalItem', () => {
  it('is an article with its heading (WCAG 1.3.1)', () => {
    render(
      <ApprovalItem
        {...labels}
        className="mt-2"
        meta="USD 120"
        pending
        requester="Ana"
        title="Expense"
      >
        Receipt
      </ApprovalItem>,
    );
    expect(screen.getByRole('article')).toHaveClass('mt-2');
    expect(screen.getByRole('heading', { level: 3, name: 'Expense' })).toBeInTheDocument();
    expect(screen.getByRole('article')).toHaveTextContent(/Ana.*USD 120.*Receipt/);
  });

  it('approves and rejects by keyboard (WCAG 2.1.1)', async () => {
    const onApprove = vi.fn();
    const onReject = vi.fn();
    render(
      <ApprovalItem
        {...labels}
        onApprove={onApprove}
        onReject={onReject}
        pending
        title="Expense"
      />,
    );
    await userEvent.tab();
    await userEvent.keyboard('{Enter}');
    expect(onReject).toHaveBeenCalledOnce();
    await userEvent.tab();
    await userEvent.keyboard('{Enter}');
    expect(onApprove).toHaveBeenCalledOnce();
  });

  it.each([
    ['approve', 'Approve', 'Reject'],
    ['reject', 'Reject', 'Approve'],
  ] as const)('waits while it sends %s (WCAG 4.1.2)', async (deciding, busy, waiting) => {
    const onApprove = vi.fn();
    render(
      <ApprovalItem
        {...labels}
        deciding={deciding}
        decidingLabel="Sending the decision"
        onApprove={onApprove}
        onReject={onApprove}
        pending
        title="Expense"
      />,
    );
    expect(screen.getByRole('button', { name: new RegExp(busy) })).toHaveAttribute(
      'aria-busy',
      'true',
    );
    const other = screen.getByRole('button', { name: new RegExp(waiting) });
    expect(other).toHaveAttribute('aria-disabled', 'true');
    await userEvent.click(other);
    expect(onApprove).not.toHaveBeenCalled();
  });

  it('shows the state instead of the buttons once decided', () => {
    render(<ApprovalItem {...labels} pending={false} status="Approved" title="Expense" />);
    expect(screen.queryByRole('button')).toBeNull();
    expect(screen.getByText('Approved')).toBeInTheDocument();
  });
});
