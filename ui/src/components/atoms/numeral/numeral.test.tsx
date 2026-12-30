import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { Numeral } from '@/components/atoms/numeral';

describe('Numeral', () => {
  it('is decoration drawn by CSS, with two digits (WCAG 1.1.1)', () => {
    const { container } = render(<Numeral value={3} />);
    const numeral = container.firstElementChild;
    expect(numeral).toHaveAttribute('aria-hidden', 'true');
    expect(numeral).toHaveAttribute('data-value', '03');
    expect(numeral).toHaveTextContent('');
    expect(numeral).toHaveClass('before:content-[attr(data-value)]', 'pointer-events-none');
  });

  it('keeps a number of two digits or more as it is', () => {
    const { container } = render(<Numeral value={12} />);
    expect(container.firstElementChild).toHaveAttribute('data-value', '12');
  });
});
