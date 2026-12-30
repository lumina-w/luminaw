import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { Skeleton } from '@/components/atoms/skeleton';

describe('Skeleton', () => {
  it.each(['line', 'block', 'circle'] as const)('hides a %s (WCAG 1.1.1)', (shape) => {
    const { container } = render(<Skeleton shape={shape} />);
    expect(container.firstElementChild).toHaveAttribute('aria-hidden', 'true');
    expect(container.firstElementChild).toHaveAttribute('data-skeleton', shape);
  });

  it('draws the rows of a paragraph, the last one shorter', () => {
    const { container } = render(<Skeleton lines={3} width="50%" />);
    expect(container.firstElementChild).toHaveStyle({ width: '50%' });
    expect(container.firstElementChild?.children).toHaveLength(3);
    expect(container.firstElementChild?.lastElementChild).toHaveClass('last:w-3/5');
  });

  it('takes a size in px or as a CSS length', () => {
    const { container } = render(
      <>
        <Skeleton height={64} shape="block" />
        <Skeleton shape="circle" width="40px" />
      </>,
    );
    expect(container.querySelector('[data-skeleton="block"]')).toHaveStyle({ height: '64px' });
    expect(container.querySelector('[data-skeleton="circle"]')).toHaveStyle({
      width: '40px',
      height: '40px',
    });
  });

  it('stops moving when the person asks for less motion', () => {
    const { container } = render(<Skeleton shape="block" />);
    expect(container.firstElementChild).toHaveClass('motion-reduce:animate-none');
  });
});
