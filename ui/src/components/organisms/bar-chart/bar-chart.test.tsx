import { render, screen, within } from '@testing-library/react';
import { createRef } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import { BarChart, type BarChartProps } from '@/components/organisms/bar-chart';

const props: BarChartProps = {
  label: 'Funnel',
  categoryLabel: 'Stage',
  categories: ['Contacted', 'Demo'],
  series: [
    { id: 'reached', label: 'Reached', values: [200, 50] },
    { id: 'current', label: 'Current', values: [100, 20] },
  ],
};
const bars = (root: HTMLElement) => [...root.querySelectorAll<HTMLElement>('[data-bar]')];
const drawn = (root: HTMLElement) =>
  root.querySelector<HTMLElement>('[data-orientation="horizontal"]');

describe('BarChart', () => {
  it.each(['vertical', 'horizontal'] as const)(
    'carries every value in a data table when %s (WCAG 1.1.1, 1.3.1)',
    (orientation) => {
      render(<BarChart {...props} orientation={orientation} />);
      const table = screen.getByRole('table', { name: 'Funnel' });
      expect(within(table).getByRole('columnheader', { name: 'Reached' })).toBeInTheDocument();
      expect(within(table).getByRole('row', { name: 'Demo 50 20' })).toBeInTheDocument();
    },
  );

  it('is vertical by default', () => {
    const { container } = render(<BarChart {...props} />);
    expect(container.querySelectorAll('rect')).toHaveLength(4);
    expect(drawn(container)).toBeNull();
  });

  it('draws horizontal bars with the category and the value of each one (WCAG 1.4.1)', () => {
    const { container } = render(<BarChart {...props} orientation="horizontal" />);
    expect(container.querySelector('svg')).toBeNull();
    expect(bars(container).map((bar) => bar.style.width)).toEqual(['100%', '50%', '25%', '10%']);
    expect(drawn(container)).toHaveTextContent('Contacted200100Demo5020');
    expect(drawn(container)).toHaveAttribute('aria-hidden', 'true');
  });

  it('stacks horizontal bars and shows their total', () => {
    const { container } = render(<BarChart {...props} orientation="horizontal" stacked />);
    expect(drawn(container)).toHaveTextContent('Contacted300Demo70');
    const [first, second] = bars(container);
    expect(first?.style.left).toBe('0%');
    expect(second?.style.left).toBe(first?.style.width);
  });

  it('draws negative bars to the left of zero', () => {
    const { container } = render(
      <BarChart
        {...props}
        categories={['June']}
        orientation="horizontal"
        series={[
          { id: 'in', label: 'In', values: [30] },
          { id: 'out', label: 'Out', values: [-10] },
        ]}
      />,
    );
    const [income, expense] = bars(container);
    expect([income?.style.left, income?.style.width]).toEqual(['25%', '75%']);
    expect([expense?.style.left, expense?.style.width]).toEqual(['0%', '25%']);
  });

  it('treats a missing value as zero', () => {
    const { container } = render(
      <BarChart
        {...props}
        orientation="horizontal"
        series={[{ id: 'a', label: 'A', values: [4] }]}
      />,
    );
    expect(bars(container)[1]?.style.width).toBe('0%');
  });

  it('takes ref and native attributes, and renders on the server', () => {
    const ref = createRef<HTMLElement>();
    render(<BarChart {...props} className="mt-2" data-testid="chart" ref={ref} />);
    expect(screen.getByTestId('chart')).toBe(ref.current);
    expect(ref.current).toHaveClass('w-chart', 'mt-2');
    expect(renderToStaticMarkup(<BarChart {...props} orientation="horizontal" />)).toContain(
      '<figure',
    );
  });
});
