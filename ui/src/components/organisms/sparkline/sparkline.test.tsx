import { render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { Sparkline } from '@/components/organisms/sparkline';

const points = () => screen.getByRole('img').querySelector('polyline')?.getAttribute('points');

describe('Sparkline', () => {
  it('is an image named with the trend (WCAG 1.1.1)', () => {
    render(<Sparkline values={[1, 2, 3]} label="Rising" />);
    expect(screen.getByRole('img', { name: 'Rising' })).toBeInTheDocument();
  });

  it('goes from the lowest value to the highest', () => {
    render(<Sparkline values={[1, 2, 3]} label="Rising" />);
    expect(points()).toBe('0,100 50,50 100,0');
  });

  it('draws equal values and a single one', () => {
    const { rerender } = render(<Sparkline values={[2, 2]} label="Flat" />);
    expect(points()).toBe('0,100 100,100');
    rerender(<Sparkline values={[2]} label="One" />);
    expect(points()).toBe('50,100');
  });

  it('takes ref and native attributes', () => {
    const ref = vi.fn();
    const { container } = render(
      <Sparkline values={[1, 2]} label="Rising" ref={ref} className="extra" data-testid="root" />,
    );
    expect(ref).toHaveBeenCalledWith(container.firstElementChild);
    expect(screen.getByTestId('root')).toHaveClass('extra');
  });
});
