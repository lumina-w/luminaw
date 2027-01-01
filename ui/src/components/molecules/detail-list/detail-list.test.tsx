import { render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { DetailList } from '@/components/molecules/detail-list';

const items = [
  { id: 'email', label: 'Email', value: 'ana@example.com' },
  { id: 'role', label: 'Role', value: 'Designer' },
];

describe('DetailList', () => {
  it('ties each fact to its name (WCAG 1.3.1)', () => {
    render(<DetailList items={items} />);
    expect(screen.getAllByRole('term').map((term) => term.textContent)).toEqual(['Email', 'Role']);
    expect(screen.getAllByRole('definition').map((value) => value.textContent)).toEqual([
      'ana@example.com',
      'Designer',
    ]);
  });

  it('is a group when it has a name (WCAG 1.3.1)', () => {
    const { rerender } = render(<DetailList items={items} label="Account" />);
    expect(screen.getByRole('group', { name: 'Account' })).toBeInTheDocument();
    rerender(<DetailList items={items} />);
    expect(screen.queryByRole('group')).toBeNull();
  });

  it('keeps the order of the items (WCAG 1.3.2)', () => {
    const { container } = render(<DetailList items={items} />);
    expect(container.textContent).toBe('Emailana@example.comRoleDesigner');
  });

  it('wraps a long value instead of scrolling (WCAG 1.4.10)', () => {
    render(<DetailList items={items} />);
    expect(screen.getByText('ana@example.com').closest('dd')).toHaveClass('wrap-anywhere');
  });

  it('measures its container in columns and wraps in a row when inline', () => {
    const { rerender } = render(<DetailList items={items} columns={3} data-testid="root" />);
    expect(screen.getByTestId('root')).toHaveClass('@container');
    expect(screen.getByTestId('root').firstElementChild).toHaveClass('@2xl:grid-cols-3');
    rerender(<DetailList items={items} layout="inline" data-testid="root" />);
    expect(screen.getByTestId('root')).not.toHaveClass('@container');
    expect(screen.getByTestId('root').firstElementChild).toHaveClass('flex', 'flex-wrap');
  });

  it('takes ref and native attributes', () => {
    const ref = vi.fn();
    const { container } = render(
      <DetailList items={items} ref={ref} className="extra" data-testid="root" />,
    );
    expect(ref).toHaveBeenCalledWith(container.firstElementChild);
    expect(screen.getByTestId('root')).toHaveClass('extra');
  });
});
