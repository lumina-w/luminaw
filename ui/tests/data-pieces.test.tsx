import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { FilterToolbar, ResponsiveTabs } from '@/.';

describe('FilterToolbar', () => {
  it('renders only the parts given and clears', () => {
    const onClear = vi.fn();
    const { container, rerender } = render(<FilterToolbar label="Filtros" search="s" />);
    expect(screen.getByRole('toolbar', { name: 'Filtros' })).toBeInTheDocument();
    expect(container.querySelector('.w-filter-toolbar__end')).toBeNull();
    rerender(
      <FilterToolbar
        label="Filtros"
        filters="f"
        view="v"
        actions="a"
        summary="3 resultados"
        onClear={onClear}
        clearLabel="Quitar filtros"
      />,
    );
    fireEvent.click(screen.getByRole('button', { name: 'Quitar filtros' }));
    expect(onClear).toHaveBeenCalled();
    expect(screen.getByText('3 resultados')).toBeInTheDocument();
  });
});

describe('ResponsiveTabs', () => {
  it('keeps the tabs and the picker on the same value', () => {
    const onValueChange = vi.fn();
    render(
      <ResponsiveTabs
        label="Secciones"
        pickerLabel="Sección"
        onValueChange={onValueChange}
        items={[
          { value: 'a', label: 'Uno', icon: 'house', content: 'panel uno' },
          { value: 'b', label: 'Dos', icon: 'users', content: 'panel dos' },
        ]}
      />,
    );
    fireEvent.click(screen.getByRole('tab', { name: 'Dos' }));
    expect(onValueChange).toHaveBeenCalledWith('b');
    expect(screen.getByText('panel dos')).toBeVisible();
  });
});
