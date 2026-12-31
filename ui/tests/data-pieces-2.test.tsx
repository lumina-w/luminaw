import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { SchemaForm } from '@/.';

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
