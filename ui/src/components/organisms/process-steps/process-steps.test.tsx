import { render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { ProcessSteps } from '@/components/organisms/process-steps';

const steps = [
  { id: '1', title: 'Plan', duration: 'Week 1', description: 'We agree' },
  { id: '2', title: 'Build' },
];

describe('ProcessSteps', () => {
  it('is an ordered list with headings (WCAG 1.3.1)', () => {
    const { container, rerender } = render(<ProcessSteps title="Process" steps={steps} />);
    expect(container.querySelector('ol')?.children).toHaveLength(2);
    expect(screen.getByRole('heading', { level: 3, name: 'Plan' })).toBeInTheDocument();
    rerender(<ProcessSteps steps={steps} />);
    expect(screen.getByRole('heading', { level: 2, name: 'Plan' })).toBeInTheDocument();
  });

  it('numbers the steps in their order (WCAG 1.3.2)', () => {
    render(<ProcessSteps steps={steps} />);
    const [first, second] = screen.getAllByRole('listitem');
    expect(first).toHaveTextContent(/1.*Plan.*Week 1.*We agree/);
    expect(second).toHaveTextContent(/2.*Build/);
  });

  it('takes ref and native attributes', () => {
    const ref = vi.fn();
    const { container } = render(
      <ProcessSteps steps={steps} ref={ref} className="extra" data-testid="root" />,
    );
    expect(ref).toHaveBeenCalledWith(container.firstElementChild);
    expect(screen.getByTestId('root')).toHaveClass('extra');
  });
});
