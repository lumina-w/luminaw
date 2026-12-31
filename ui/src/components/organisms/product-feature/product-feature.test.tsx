import { render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { ProductFeature } from '@/components/organisms/product-feature';

describe('ProductFeature', () => {
  it('has a heading and a list of points (WCAG 1.3.1)', () => {
    render(<ProductFeature title="CRM" points={['Reminders', 'Notes']} />);
    expect(screen.getByRole('heading', { level: 2, name: 'CRM' })).toBeInTheDocument();
    expect(screen.getAllByRole('listitem')).toHaveLength(2);
  });

  it('reads the text first, also when reversed (WCAG 1.3.2)', () => {
    render(<ProductFeature title="CRM" reverse media={<img src="/a.png" alt="List" />} />);
    const image = screen.getByRole('img', { name: 'List' });
    expect(screen.getByRole('heading').compareDocumentPosition(image)).toBe(
      Node.DOCUMENT_POSITION_FOLLOWING,
    );
    expect(image.parentElement).toHaveClass('@4xl:-order-1');
  });

  it('shows the label, the description and the actions', () => {
    render(<ProductFeature title="CRM" eyebrow="Sales" description="Line" actions="Go" />);
    for (const text of ['Sales', 'Line', 'Go']) expect(screen.getByText(text)).toBeVisible();
  });

  it('takes ref and native attributes', () => {
    const ref = vi.fn();
    const { container } = render(
      <ProductFeature title="CRM" ref={ref} className="extra" data-testid="root" />,
    );
    expect(ref).toHaveBeenCalledWith(container.firstElementChild);
    expect(screen.getByTestId('root')).toHaveClass('extra');
  });
});
