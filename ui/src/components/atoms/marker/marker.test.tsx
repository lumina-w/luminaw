import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { Marker } from '@/components/atoms/marker';

describe('Marker', () => {
  it('is decoration: a small grey diamond by default (WCAG 1.1.1)', () => {
    const { container } = render(<Marker />);
    const marker = container.firstElementChild;
    expect(marker).toHaveAttribute('aria-hidden', 'true');
    expect(marker).toHaveAttribute('data-marker', 'diamond');
    expect(marker).toHaveClass('rotate-45', 'size-(--w-size-marker-sm)', 'bg-fg-muted');
  });

  it('takes a shape, a size and a tone', () => {
    const { container } = render(<Marker shape="dot" size="md" tone="success" />);
    expect(container.firstElementChild).toHaveClass(
      'rounded-(--w-radius-round)',
      'size-(--w-size-marker-md)',
      'bg-success',
    );
  });
});
