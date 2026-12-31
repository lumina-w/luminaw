import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { ApprovalItem } from '@/.';

describe('ApprovalItem and NotificationList', () => {
  it('approves and rejects while pending', () => {
    const onApprove = vi.fn();
    const onReject = vi.fn();
    const { rerender } = render(
      <ApprovalItem
        title="Gasto"
        pending
        approveLabel="Aprobar"
        rejectLabel="Rechazar"
        onApprove={onApprove}
        onReject={onReject}
        summary="Licencia"
        meta="$1"
        requester="Ana"
      />,
    );
    fireEvent.click(screen.getByRole('button', { name: 'Aprobar' }));
    fireEvent.click(screen.getByRole('button', { name: 'Rechazar' }));
    expect(onApprove).toHaveBeenCalled();
    expect(onReject).toHaveBeenCalled();
    rerender(
      <ApprovalItem
        title="Gasto"
        pending={false}
        status="Aprobada"
        approveLabel="Aprobar"
        rejectLabel="Rechazar"
      />,
    );
    expect(screen.queryByRole('button')).toBeNull();
    expect(screen.getByText('Aprobada')).toBeInTheDocument();
  });
});
