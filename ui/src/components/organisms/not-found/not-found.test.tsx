import { render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { NotFound } from '@/components/organisms/not-found';

const props = { brand: 'Acme', title: 'Not here', description: 'Check it', homeLabel: 'Go home' };

describe('NotFound', () => {
  it('is the main part of the page with one heading (WCAG 1.3.1)', () => {
    render(<NotFound {...props} />);
    expect(screen.getByRole('main')).toHaveTextContent('Acme404Not hereCheck itGo home');
    expect(screen.getByRole('heading', { level: 1, name: 'Not here' })).toBeInTheDocument();
  });

  it('says where the button goes (WCAG 2.4.4)', () => {
    const { rerender } = render(<NotFound {...props} />);
    expect(screen.getByRole('link', { name: 'Go home' })).toHaveAttribute('href', '/');
    rerender(<NotFound {...props} homeHref="/en" />);
    expect(screen.getByRole('link', { name: 'Go home' })).toHaveAttribute('href', '/en');
  });

  it('takes ref and native attributes', () => {
    const ref = vi.fn();
    const { container } = render(
      <NotFound {...props} ref={ref} className="extra" data-testid="root" />,
    );
    expect(ref).toHaveBeenCalledWith(container.firstElementChild);
    expect(screen.getByTestId('root')).toHaveClass('extra');
  });
});
