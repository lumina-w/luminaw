import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { Divider } from '@/components/atoms/divider';

describe('Divider', () => {
  it('is decoration: a native hr nobody hears (WCAG 1.3.1)', () => {
    const { container } = render(<Divider />);
    expect(container.firstElementChild?.tagName).toBe('HR');
    expect(container.firstElementChild).toHaveAttribute('aria-hidden', 'true');
    expect(screen.queryByRole('separator')).toBeNull();
  });

  it('is a thin horizontal rule by default, and an ink one when strong', () => {
    const { container, rerender } = render(<Divider />);
    const rule = container.firstElementChild;
    expect(rule).toHaveAttribute('data-orientation', 'horizontal');
    expect(rule).toHaveClass('w-full', 'border-t', 'border-border');
    rerender(<Divider variant="strong" />);
    expect(rule).toHaveClass('border-border-emphasis');
    expect(rule).not.toHaveClass('border-border');
  });

  it('fills the height of its row when vertical', () => {
    const { container } = render(<Divider orientation="vertical" />);
    expect(container.firstElementChild).toHaveAttribute('data-orientation', 'vertical');
    expect(container.firstElementChild).toHaveClass('self-stretch', 'border-s');
  });
});
