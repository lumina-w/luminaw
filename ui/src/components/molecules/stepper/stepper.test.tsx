import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { Stepper } from '@/components/molecules/stepper';

const steps = [{ label: 'Company' }, { label: 'Team' }, { label: 'Billing', id: 'billing' }];

describe('Stepper', () => {
  it('lists the steps in order and marks the current one (WCAG 1.3.1)', () => {
    render(
      <Stepper
        className="mt-2"
        current={2}
        data-testid="flow"
        progressLabel="Step 2 of 3"
        steps={steps}
      />,
    );
    expect(screen.getByTestId('flow')).toHaveClass('mt-2');
    const items = screen.getAllByRole('listitem');
    expect(items.map((item) => item.dataset.state)).toEqual(['done', 'current', 'ahead']);
    expect(items[1]).toHaveAttribute('aria-current', 'step');
    expect(items[0]).not.toHaveAttribute('aria-current');
    expect(screen.getByText('Team')).toHaveClass('w-tone--primary');
    expect(screen.getByText('Billing')).toHaveClass('w-tone--secondary');
  });

  it('says the position in words on the bar (WCAG 4.1.2)', () => {
    render(<Stepper current={2} progressLabel="Step 2 of 3" steps={steps} />);
    expect(screen.getByRole('progressbar', { name: 'Step 2 of 3' })).toHaveAttribute(
      'aria-valuenow',
      '67',
    );
  });

  it.each([
    [0, 'Company'],
    [9, 'Billing'],
  ] as const)('keeps step %s inside the flow', (current, label) => {
    render(<Stepper current={current} progressLabel="Step" steps={steps} />);
    expect(screen.getByText(label).closest('li')).toHaveAttribute('aria-current', 'step');
  });
});
