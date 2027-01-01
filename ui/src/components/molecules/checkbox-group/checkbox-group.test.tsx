import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { createRef, useState } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it, vi } from 'vitest';
import { CheckboxGroup, type CheckboxGroupProps } from '@/components/molecules/checkbox-group';

const base: CheckboxGroupProps = {
  legend: 'Sections',
  name: 'sections',
  options: [
    { value: 'catalog', label: 'Catalog' },
    { value: 'sales', label: 'Sales' },
    { value: 'support', label: 'Support' },
  ],
  value: [],
  onValueChange: () => {},
};

function Controlled({ onValueChange }: { onValueChange: (values: string[]) => void }) {
  const [value, setValue] = useState<string[]>([]);
  return (
    <CheckboxGroup
      {...base}
      value={value}
      onValueChange={(next) => {
        setValue(next);
        onValueChange(next);
      }}
    />
  );
}

describe('CheckboxGroup', () => {
  it('is a group named by its legend, also on the server (WCAG 1.3.1)', () => {
    expect(renderToStaticMarkup(<CheckboxGroup {...base} />)).toContain('<fieldset');
    render(<CheckboxGroup {...base} value={['sales']} />);
    expect(screen.getByRole('group', { name: 'Sections' })).toBeInTheDocument();
    expect(screen.getByRole('checkbox', { name: 'Sales' })).toBeChecked();
    expect(screen.getByRole('checkbox', { name: 'Catalog' })).not.toBeChecked();
  });

  it('reports the values in the order they were checked, from the keyboard (WCAG 2.1.1)', async () => {
    const onValueChange = vi.fn();
    render(<Controlled onValueChange={onValueChange} />);
    await userEvent.click(screen.getByRole('checkbox', { name: 'Support' }));
    await userEvent.tab({ shift: true });
    await userEvent.keyboard(' ');
    expect(onValueChange).toHaveBeenLastCalledWith(['support', 'sales']);
    await userEvent.click(screen.getByRole('checkbox', { name: 'Support' }));
    expect(onValueChange).toHaveBeenLastCalledWith(['sales']);
  });

  it('describes the group with its hint, or with its error (WCAG 3.3.1, 3.3.2)', () => {
    const { rerender } = render(<CheckboxGroup {...base} hint="Choose what they see" />);
    const group = screen.getByRole('group', { name: 'Sections' });
    expect(group).toHaveAccessibleDescription('Choose what they see');
    expect(group).not.toHaveAttribute('aria-invalid');
    rerender(<CheckboxGroup {...base} hint="Choose what they see" error="Choose one" />);
    expect(group).toHaveAccessibleDescription(/Choose one/);
    expect(group).toHaveAttribute('aria-invalid', 'true');
  });

  it('keeps every option in reach when disabled and says why (WCAG 4.1.2)', async () => {
    const onValueChange = vi.fn();
    render(
      <CheckboxGroup {...base} disabled disabledReason="Saving" onValueChange={onValueChange} />,
    );
    const option = screen.getByRole('checkbox', { name: 'Catalog' });
    expect(option).toHaveAttribute('aria-disabled', 'true');
    expect(option).toHaveAccessibleDescription('Saving');
    await userEvent.click(option);
    expect(onValueChange).not.toHaveBeenCalled();
  });

  it('keeps a hidden legend as the name of the group', () => {
    render(<CheckboxGroup {...base} legendHidden />);
    expect(screen.getByRole('group', { name: 'Sections' })).toBeInTheDocument();
    expect(screen.getByText('Sections')).toHaveClass('sr-only');
  });

  it('takes ref and native attributes, and two columns', () => {
    const ref = createRef<HTMLFieldSetElement>();
    const { container } = render(
      <CheckboxGroup {...base} ref={ref} className="mt-2" columns={2} data-testid="root" />,
    );
    expect(ref.current).toBe(screen.getByTestId('root'));
    expect(ref.current).toHaveClass('mt-2');
    expect(container.querySelector('.\\@md\\:grid-cols-2')).not.toBeNull();
  });
});
