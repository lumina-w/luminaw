import { render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { Statement } from '@/components/organisms/statement';

describe('Statement', () => {
  it('has the sentence as a heading (WCAG 1.3.1)', () => {
    render(<Statement title="We care" />);
    expect(screen.getByRole('heading', { level: 2, name: 'We care' })).toBeInTheDocument();
  });

  it('shows the parts it is given', () => {
    render(
      <Statement title="We care" eyebrow="Belief" footer="Ana">
        <p>Why</p>
      </Statement>,
    );
    for (const text of ['Belief', 'Why', 'Ana']) expect(screen.getByText(text)).toBeVisible();
  });

  it('is a dark surface only when inverse', () => {
    const { container, rerender } = render(<Statement title="We care" />);
    expect(container.querySelector('[data-surface]')).toBeNull();
    rerender(<Statement title="We care" tone="inverse" align="center" />);
    expect(container.querySelector('[data-surface="dark"]')).toHaveClass('text-center');
  });

  it('takes ref and native attributes', () => {
    const ref = vi.fn();
    const { container } = render(
      <Statement title="We care" ref={ref} className="extra" data-testid="root" />,
    );
    expect(ref).toHaveBeenCalledWith(container.firstElementChild);
    expect(screen.getByTestId('root')).toHaveClass('extra');
  });
});
