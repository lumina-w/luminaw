import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { DataTable, type DataTableProps } from '@/components/organisms/data-table';

interface Person {
  id: string;
  name: string;
}

const props: DataTableProps<Person> = {
  label: 'People',
  rows: [
    { id: 'a', name: 'Ana' },
    { id: 'b', name: 'Bea' },
  ],
  rowKey: (row) => row.id,
  columns: [
    { id: 'name', header: 'Name', cell: (row) => row.name, sortable: true, primary: true },
    { id: 'size', header: 'Letters', cell: (row) => row.name.length, align: 'end' },
  ],
};

describe('DataTable', () => {
  it('is a named table with titles and cells (WCAG 1.3.1)', () => {
    render(<DataTable {...props} captioned />);
    expect(screen.getByRole('table', { name: 'People' })).toHaveAttribute('role', 'table');
    expect(screen.getByRole('columnheader', { name: 'Letters' })).not.toHaveAttribute('aria-sort');
    expect(screen.getAllByRole('cell')).toHaveLength(4);
    expect(document.querySelectorAll('[data-cell-label]')).toHaveLength(2);
  });

  it('takes the focus so the arrow keys scroll it (WCAG 2.1.1)', () => {
    render(<DataTable {...props} />);
    expect(screen.getByRole('region', { name: 'People' })).toHaveAttribute('tabindex', '0');
  });

  it('says the order and asks for the next one (WCAG 4.1.2)', () => {
    const onSortChange = vi.fn();
    const { rerender } = render(<DataTable {...props} onSortChange={onSortChange} />);
    const header = screen.getByRole('columnheader', { name: 'Name' });
    const ask = () => fireEvent.click(screen.getByRole('button', { name: 'Name' }));
    expect(header).toHaveAttribute('aria-sort', 'none');
    ask();
    expect(onSortChange).toHaveBeenLastCalledWith({ column: 'name', direction: 'ascending' });
    for (const [now, next] of [
      ['ascending', 'descending'],
      ['descending', 'ascending'],
    ] as const) {
      rerender(
        <DataTable
          {...props}
          onSortChange={onSortChange}
          sort={{ column: 'name', direction: now }}
        />,
      );
      expect(header).toHaveAttribute('aria-sort', now);
      ask();
      expect(onSortChange).toHaveBeenLastCalledWith({ column: 'name', direction: next });
    }
  });

  it('selects one row or all of them', () => {
    const onChange = vi.fn();
    const selection = { onChange, allLabel: 'All', rowLabel: (key: string) => `Row ${key}` };
    const { rerender } = render(
      <DataTable {...props} selection={{ ...selection, selected: ['a'] }} />,
    );
    fireEvent.click(screen.getByRole('checkbox', { name: 'All' }));
    expect(onChange).toHaveBeenLastCalledWith(['a', 'b']);
    fireEvent.click(screen.getByRole('checkbox', { name: 'Row a' }));
    expect(onChange).toHaveBeenLastCalledWith([]);
    fireEvent.click(screen.getByRole('checkbox', { name: 'Row b' }));
    expect(onChange).toHaveBeenLastCalledWith(['a', 'b']);
    rerender(<DataTable {...props} selection={{ ...selection, selected: ['a', 'b'] }} />);
    fireEvent.click(screen.getByRole('checkbox', { name: 'All' }));
    expect(onChange).toHaveBeenLastCalledWith([]);
  });

  it('shows the actions of each row, the foot and what goes with no rows', () => {
    const { rerender } = render(
      <DataTable
        {...props}
        actionsLabel="Actions"
        footer="Foot"
        rowActions={(row) => <button type="button">Edit {row.name}</button>}
      />,
    );
    expect(screen.getByRole('columnheader', { name: 'Actions' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Edit Bea' })).toBeInTheDocument();
    expect(screen.getByText('Foot')).toBeVisible();
    rerender(<DataTable {...props} rows={[]} empty={<p>None</p>} />);
    expect(screen.getByText('None')).toBeVisible();
    expect(screen.queryByRole('cell')).toBeNull();
  });

  it('takes ref and native attributes', () => {
    const ref = vi.fn();
    const { container } = render(
      <DataTable {...props} ref={ref} className="extra" data-testid="root" />,
    );
    expect(ref).toHaveBeenCalledWith(container.firstElementChild);
    expect(screen.getByTestId('root')).toHaveClass('extra');
  });
});
