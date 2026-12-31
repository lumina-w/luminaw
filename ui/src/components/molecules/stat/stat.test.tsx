import { render, screen } from '@testing-library/react';
import { createRef } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import { Stat } from '@/components/molecules/stat';

describe('Stat', () => {
  it('reads the value, its label and its note in order (WCAG 1.3.2)', () => {
    const { container } = render(<Stat label="Projects" note="Since 2021" value="48" />);
    expect(container.textContent).toBe('48ProjectsSince 2021');
    expect(screen.getByText('48')).toHaveClass('w-tone--accent');
  });

  it.each(['success', 'warning', 'danger'] as const)('colours the value %s', (tone) => {
    render(<Stat label="Replies" tone={tone} value="3" />);
    expect(screen.getByText('3')).toHaveClass(`w-tone--${tone}`);
  });

  it('puts the tone of the value over the one of the trend, which keeps its own', () => {
    render(
      <Stat
        label="Cost"
        tone="warning"
        trend={{ direction: 'up', children: '5% more' }}
        value="9"
      />,
    );
    expect(screen.getByText('9')).toHaveClass('w-tone--warning');
    expect(screen.getByText('5% more')).toHaveClass('w-tone--success');
  });

  it('says the change in words beside its arrow (WCAG 1.1.1, 1.4.1)', () => {
    const { container } = render(
      <Stat label="Time" trend={{ direction: 'up', children: '40 ms slower' }} value="320" />,
    );
    expect(screen.getByText('40 ms slower')).toBeVisible();
    expect(container.querySelector('svg')).toHaveAttribute('aria-hidden', 'true');
  });

  it('takes ref and native attributes, and renders on the server', () => {
    const ref = createRef<HTMLDivElement>();
    render(<Stat className="mt-2" data-testid="stat" label="A" ref={ref} value="1" />);
    expect(screen.getByTestId('stat')).toBe(ref.current);
    expect(ref.current).toHaveClass('w-stat', 'mt-2');
    expect(renderToStaticMarkup(<Stat label="A" size="lg" value="1" />)).toContain('w-stat--lg');
  });
});
