import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { Stat } from '@/.';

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
