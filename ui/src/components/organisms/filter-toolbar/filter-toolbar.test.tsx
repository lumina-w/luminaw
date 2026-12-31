import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { FilterToolbar } from '@/components/organisms/filter-toolbar';

describe('FilterToolbar', () => {
  it('is a group with a name (WCAG 1.3.1)', () => {
    render(
      <FilterToolbar
        label="Filter"
        search={<p>Search</p>}
        filters={<p>Stage</p>}
        view={<p>View</p>}
        actions={<p>Add</p>}
      />,
    );
    expect(screen.getByRole('group', { name: 'Filter' })).toHaveTextContent('SearchStageViewAdd');
    expect(screen.queryByRole('status')).toBeNull();
  });

  it('announces the number of results (WCAG 4.1.3)', () => {
    const { rerender } = render(<FilterToolbar label="Filter" summary="38 clients" />);
    const status = screen.getByRole('status');
    rerender(<FilterToolbar label="Filter" summary="4 clients" />);
    expect(status).toHaveTextContent('4 clients');
  });

  it('removes the filters', () => {
    const onClear = vi.fn();
    render(<FilterToolbar label="Filter" onClear={onClear} clearLabel="Remove" />);
    fireEvent.click(screen.getByRole('button', { name: 'Remove' }));
    expect(onClear).toHaveBeenCalledExactlyOnceWith();
  });

  it('takes ref and native attributes', () => {
    const ref = vi.fn();
    const { container } = render(
      <FilterToolbar label="Filter" ref={ref} className="extra" data-testid="root" />,
    );
    expect(ref).toHaveBeenCalledWith(container.firstElementChild);
    expect(screen.getByTestId('root')).toHaveClass('extra');
  });
});
