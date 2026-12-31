import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { DataTable, RecordList, SchemaForm } from '@/.';

const rows = [
  { id: 'a', name: 'Ana' },
  { id: 'b', name: 'Bea' },
];

describe('DataTable', () => {
  it('sorts, selects and shows row actions', () => {
    const onSortChange = vi.fn();
    const onChange = vi.fn();
    render(
      <DataTable
        label="Personas"
        rows={rows}
        rowKey={(row) => row.id}
        columns={[{ id: 'name', header: 'Nombre', cell: (row) => row.name, sortable: true }]}
        sort={{ column: 'name', direction: 'ascending' }}
        onSortChange={onSortChange}
        selection={{
          selected: ['a'],
          onChange,
          allLabel: 'Todos',
          rowLabel: (key) => `Fila ${key}`,
        }}
        rowActions={(row) => <button type="button">Editar {row.name}</button>}
        actionsLabel="Acciones"
      />,
    );
    expect(screen.getByRole('columnheader', { name: /Nombre/ })).toHaveAttribute(
      'aria-sort',
      'ascending',
    );
    fireEvent.click(screen.getByRole('button', { name: /Nombre/ }));
    expect(onSortChange).toHaveBeenCalledWith({ column: 'name', direction: 'descending' });
    fireEvent.click(screen.getByRole('checkbox', { name: 'Todos' }));
    expect(onChange).toHaveBeenCalledWith(['a', 'b']);
    fireEvent.click(screen.getByRole('checkbox', { name: 'Fila a' }));
    expect(onChange).toHaveBeenLastCalledWith([]);
    expect(screen.getByRole('button', { name: 'Editar Bea' })).toBeInTheDocument();
    expect(screen.getAllByRole('cell')[1]).toHaveAttribute('data-label', 'Nombre');
  });

  it('shows the empty state without rows', () => {
    render(
      <DataTable
        label="Personas"
        rows={[]}
        rowKey={(row: { id: string }) => row.id}
        columns={[]}
        empty={<p>Nada</p>}
        footer={<p>pie</p>}
      />,
    );
    expect(screen.getByText('Nada')).toBeInTheDocument();
    expect(screen.getByText('pie')).toBeInTheDocument();
  });
});

describe('RecordList', () => {
  it('renders records with links and an empty state', () => {
    const { rerender } = render(
      <RecordList
        label="Propuestas"
        items={[{ id: '1', title: 'Uno', href: '#1', actions: 'x' }]}
      />,
    );
    expect(screen.getByRole('link', { name: 'Uno' })).toHaveAttribute('href', '#1');
    rerender(<RecordList label="Propuestas" items={[]} empty={<p>Vacío</p>} />);
    expect(screen.getByText('Vacío')).toBeInTheDocument();
  });
});

describe('SchemaForm', () => {
  it('maps field kinds to controls and submits the values', () => {
    const onChange = vi.fn();
    const onSubmit = vi.fn();
    render(
      <SchemaForm
        values={{ name: 'Ana', ok: false }}
        onChange={onChange}
        onSubmit={onSubmit}
        submitLabel="Guardar"
        errors={{ name: 'Revisa el nombre' }}
        columns={2}
        fields={[
          { name: 'name', label: 'Nombre', kind: 'text', required: true },
          { name: 'age', label: 'Edad', kind: 'number' },
          { name: 'notes', label: 'Notas', kind: 'textarea', wide: true },
          { name: 'ok', label: 'Ok', kind: 'checkbox', text: 'Acepto' },
          { name: 'value', label: 'Valor', kind: 'money', currency: 'COP', locale: 'es-CO' },
          { name: 'tags', label: 'Tags', kind: 'tags', removeLabel: (t) => t },
          {
            name: 'stage',
            label: 'Etapa',
            kind: 'select',
            options: [{ value: 'a', label: 'A' }],
            emptyText: '-',
          },
          {
            name: 'date',
            label: 'Fecha',
            kind: 'date',
            locale: 'es-CO',
            labels: { open: 'Abrir', previousMonth: 'Ant', nextMonth: 'Sig' },
          },
        ]}
      />,
    );
    expect(screen.getByText('Revisa el nombre')).toBeInTheDocument();
    fireEvent.change(screen.getByRole('spinbutton', { name: /Edad/ }), { target: { value: '30' } });
    expect(onChange).toHaveBeenCalledWith({ name: 'Ana', ok: false, age: 30 });
    fireEvent.change(screen.getByRole('textbox', { name: /Notas/ }), { target: { value: 'x' } });
    expect(onChange).toHaveBeenLastCalledWith({ name: 'Ana', ok: false, notes: 'x' });
    fireEvent.click(screen.getByRole('checkbox', { name: 'Acepto' }));
    expect(onChange).toHaveBeenLastCalledWith({ name: 'Ana', ok: true });
    fireEvent.click(screen.getByRole('button', { name: 'Guardar' }));
    expect(onSubmit).toHaveBeenCalledWith({ name: 'Ana', ok: false });
  });
});
