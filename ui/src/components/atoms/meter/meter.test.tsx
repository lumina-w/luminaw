import { render, screen } from '@testing-library/react';
import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import { Meter, type MeterProps } from '@/components/atoms/meter';

const props: MeterProps = {
  label: 'Sent today',
  value: 24,
  max: 40,
  low: 20,
  high: 30,
  valueText: '24 sent, inside the target',
};
const fill = () => screen.getByRole('meter').firstElementChild as HTMLElement;

describe('Meter', () => {
  it('is a named meter with its range and its value in words (WCAG 1.1.1, 4.1.2)', () => {
    render(<Meter {...props} />);
    const meter = screen.getByRole('meter', { name: 'Sent today' });
    expect(meter).toHaveAttribute('aria-valuemin', '0');
    expect(meter).toHaveAttribute('aria-valuemax', '40');
    expect(meter).toHaveAttribute('aria-valuenow', '24');
    expect(meter).toHaveAttribute('aria-valuetext', '24 sent, inside the target');
    expect(fill()).toHaveStyle({ width: '60%' });
  });

  it.each([
    [19, 'under', 'bg-warning'],
    [20, 'inside', 'bg-success'],
    [30, 'inside', 'bg-success'],
    [31, 'over', 'bg-danger'],
  ])('puts %i %s the window', (value, zone, color) => {
    render(<Meter {...props} value={value} />);
    expect(screen.getByRole('meter')).toHaveAttribute('data-zone', zone);
    expect(fill()).toHaveClass(color);
  });

  it('says the zone in visible words and marks the window, not by colour alone (WCAG 1.4.1)', () => {
    const { container } = render(<Meter {...props} value={12} valueText="12 sent, 8 to go" />);
    expect(screen.getByText('12 sent, 8 to go')).toBeVisible();
    const edges = [...container.querySelectorAll<HTMLElement>('[data-window-edge]')];
    expect(edges.map((edge) => edge.style.left)).toEqual(['50%', '75%']);
  });

  it('keeps the fill and the value inside the scale', () => {
    const { rerender } = render(<Meter {...props} value={90} />);
    expect(screen.getByRole('meter')).toHaveAttribute('aria-valuenow', '40');
    expect(fill()).toHaveStyle({ width: '100%' });
    rerender(<Meter {...props} min={10} value={5} />);
    expect(screen.getByRole('meter')).toHaveAttribute('aria-valuenow', '10');
    expect(fill()).toHaveStyle({ width: '0%' });
    rerender(<Meter {...props} max={0} />);
    expect(fill()).toHaveStyle({ width: '0%' });
  });

  it('renders on the server', () => {
    const html = renderToStaticMarkup(<Meter {...props} />);
    expect(html).toContain('role="meter"');
    expect(html).toContain('24 sent, inside the target');
  });
});
