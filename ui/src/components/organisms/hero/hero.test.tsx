import { render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { Hero } from '@/components/organisms/hero';

describe('Hero', () => {
  it('has its title as the heading of the page (WCAG 1.3.1)', () => {
    render(<Hero title="Promise" />);
    expect(screen.getByRole('heading', { level: 1, name: 'Promise' })).toBeInTheDocument();
  });

  it('reads the text before the visual (WCAG 1.3.2)', () => {
    render(<Hero title="Promise" media={<img src="/a.png" alt="Product" />} />);
    const heading = screen.getByRole('heading');
    const image = screen.getByRole('img', { name: 'Product' });
    expect(heading.compareDocumentPosition(image)).toBe(Node.DOCUMENT_POSITION_FOLLOWING);
  });

  it('shows the optional parts', () => {
    render(
      <Hero
        actions={<a href="#a">Go</a>}
        align="center"
        description="Line"
        eyebrow="Label"
        proof="12"
        title="Promise"
      />,
    );
    for (const text of ['Go', 'Line', 'Label', '12']) expect(screen.getByText(text)).toBeVisible();
  });

  it('takes ref and native attributes', () => {
    const ref = vi.fn();
    const { container } = render(
      <Hero title="Promise" ref={ref} className="extra" data-testid="root" />,
    );
    expect(ref).toHaveBeenCalledWith(container.firstElementChild);
    expect(screen.getByTestId('root')).toHaveClass('extra');
  });
});
