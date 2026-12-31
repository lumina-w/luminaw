import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { ResponsiveTabs } from '@/.';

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
