import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { Row } from '@/components/molecules/row';

describe('Row', () => {
  it('reads the name before the value and the actions after both (WCAG 1.3.1)', () => {
    render(
      <Row
        actions={<button type="button">Edit</button>}
        className="mt-2"
        data-testid="row"
        label="Status"
      >
        Published
      </Row>,
    );
    const row = screen.getByTestId('row');
    expect(row).toHaveTextContent(/^Status\s*Published\s*Edit$/);
    expect(row).toHaveClass('border-b', 'mt-2');
    expect(screen.getByText('Status')).toHaveClass('w-tone--secondary');
    expect(screen.getByRole('button', { name: 'Edit' })).toBeInTheDocument();
  });
});
