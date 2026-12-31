import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { Input } from '@/components/atoms/input';
import { Field } from '@/components/molecules/field';

describe('Field', () => {
  it('names and describes its control (WCAG 1.3.1, 3.3.2)', () => {
    render(
      <Field
        className="mt-2"
        data-testid="field"
        helper="We reply soon"
        label="Email"
        placeholder="ana@example.com"
        required
      >
        {(control) => <Input {...control} />}
      </Field>,
    );
    expect(screen.getByTestId('field')).toHaveClass('grid', 'mt-2');
    const input = screen.getByRole('textbox', { name: /Email/ });
    expect(input).toBeRequired();
    expect(input).toHaveAttribute('placeholder', 'ana@example.com');
    expect(input).toHaveAccessibleDescription('We reply soon');
    expect(input).not.toHaveAttribute('aria-invalid');
  });

  it('puts the error in the place of the helper and links it (WCAG 3.3.1)', () => {
    render(
      <Field error="Write your email" helper="We reply soon" label="Email">
        {(control) => <Input {...control} />}
      </Field>,
    );
    const input = screen.getByRole('textbox', { name: 'Email' });
    expect(input).toHaveAttribute('aria-invalid', 'true');
    expect(input).toHaveAccessibleDescription('Write your email');
    expect(screen.queryByText('We reply soon')).toBeNull();
  });

  it('keeps a given id and leaves a field with no message undescribed', () => {
    render(
      <Field id="name" label="Name" optionalText="Optional">
        {(control) => <Input {...control} />}
      </Field>,
    );
    const input = screen.getByRole('textbox', { name: 'Name (Optional)' });
    expect(input).toHaveAttribute('id', 'name');
    expect(input).not.toHaveAttribute('aria-describedby');
  });
});
