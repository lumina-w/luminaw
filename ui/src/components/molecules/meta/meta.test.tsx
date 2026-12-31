import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { Clock } from 'lucide-react';
import { Meta } from '@/components/molecules/meta';

describe('Meta', () => {
  it('separates the facts with hidden diamonds and hidden icons (WCAG 1.1.1)', () => {
    render(
      <Meta
        data-testid="meta"
        items={[
          { id: 'date', children: 'May 4' },
          { id: 'time', children: '6 min', icon: Clock },
        ]}
      />,
    );
    const line = screen.getByTestId('meta');
    expect(line).toHaveTextContent('May 4 6 min');
    expect(line.querySelectorAll('[data-marker]')).toHaveLength(1);
    expect(line.querySelector('svg')).toHaveAttribute('aria-hidden', 'true');
    expect(line).toHaveClass('w-text--meta', 'w-tone--secondary', 'flex-wrap');
  });

  it('is one paragraph read in order (WCAG 1.3.1)', () => {
    render(<Meta items={[{ id: 'date', children: 'May 4' }]} />);
    expect(screen.getByText('May 4').closest('p')).not.toBeNull();
  });
});
