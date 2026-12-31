import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { Figure, Stat } from '@/.';

describe('Figure', () => {
  it('renders image, ratio, bar and caption', () => {
    const { container } = render(
      <Figure accentBar alt="Portrait" caption="Fig. 01" ratio="4/5" src="/a.png" />,
    );
    const image = screen.getByRole('img', { name: 'Portrait' });
    expect(image).toHaveAttribute('loading', 'lazy');
    expect(container.querySelector('.w-figure__frame')).toHaveClass(
      'w-figure__frame--4-5',
      'w-figure__frame--bar',
    );
    expect(screen.getByText('Fig. 01').tagName.toLowerCase()).toBe('figcaption');
  });

  it('renders without caption', () => {
    const { container } = render(<Figure alt="" src="/a.png" />);
    expect(container.querySelector('figcaption')).toBeNull();
  });
});

describe('Stat', () => {
  it('colors the trend by meaning', () => {
    const { container } = render(
      <>
        <Stat label="Clients" note="2025" trend={{ direction: 'up', children: '12%' }} value="40" />
        <Stat
          label="Churn"
          size="lg"
          trend={{ direction: 'down', children: '3%', positive: true }}
          value="2%"
        />
        <Stat label="Cost" size="sm" trend={{ direction: 'down', children: '5%' }} value="9" />
        <Stat label="Plain" value="1" />
      </>,
    );
    const trends = container.querySelectorAll('.w-stat__trend');
    expect(trends[0]).toHaveClass('w-tone--success');
    expect(trends[1]).toHaveClass('w-tone--success');
    expect(trends[2]).toHaveClass('w-tone--danger');
    expect(screen.getByText('2025')).toHaveClass('w-tone--secondary');
  });
});
