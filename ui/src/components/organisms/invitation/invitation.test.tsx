import { render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { Invitation } from '@/components/organisms/invitation';

const unavailable = { title: 'Expired', description: 'Ask again', action: 'Sign in' };

describe('Invitation', () => {
  it('has one heading for the page, also when it cannot be used (WCAG 1.3.1)', () => {
    const { rerender } = render(
      <Invitation status="valid" title="Ana invited you" unavailable={unavailable}>
        <p>Form</p>
      </Invitation>,
    );
    expect(screen.getByRole('heading', { level: 1, name: 'Ana invited you' })).toBeInTheDocument();
    expect(screen.getByText('Form')).toBeVisible();
    rerender(
      <Invitation status="expired" title="Ana invited you" unavailable={unavailable}>
        <p>Form</p>
      </Invitation>,
    );
    expect(screen.getByRole('heading', { level: 1, name: 'Expired' })).toBeInTheDocument();
    expect(screen.getByText('Ask again')).toBeVisible();
    expect(screen.queryByText('Form')).toBeNull();
  });

  it('says who invites and to what (WCAG 2.4.6)', () => {
    const { container } = render(
      <Invitation
        description="Create your account"
        facts={[{ id: 'role', label: 'Role', value: 'Sales' }]}
        inviter={{ name: 'Ana' }}
        status="valid"
        title="Ana invited you"
      />,
    );
    for (const text of ['Create your account', 'Role', 'Sales'])
      expect(screen.getByText(text)).toBeVisible();
    expect(container.querySelector('[data-status="valid"]')).toHaveTextContent(/^AAna invited you/);
  });

  it('takes ref and native attributes', () => {
    const ref = vi.fn();
    const { container } = render(
      <Invitation status="valid" title="Ana" ref={ref} className="extra" data-testid="root" />,
    );
    expect(ref).toHaveBeenCalledWith(container.firstElementChild);
    expect(screen.getByTestId('root')).toHaveClass('extra');
  });
});
