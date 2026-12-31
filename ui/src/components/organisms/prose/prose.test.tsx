import { render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { Prose } from '@/components/organisms/prose';

describe('Prose', () => {
  it('keeps the elements of the text (WCAG 1.3.1)', () => {
    render(
      <Prose>
        <h2>Limits</h2>
        <ul>
          <li>By address</li>
        </ul>
      </Prose>,
    );
    expect(screen.getByRole('heading', { level: 2, name: 'Limits' })).toBeInTheDocument();
    expect(screen.getByRole('listitem')).toHaveTextContent('By address');
  });

  it('scrolls wide tables and code inside their box (WCAG 1.4.10)', () => {
    const { container } = render(<Prose>Text</Prose>);
    expect(container.firstElementChild).toHaveClass('[&_table]:overflow-x-auto');
    expect(container.firstElementChild).toHaveClass('[&_pre]:overflow-x-auto');
  });

  it('has a small size', () => {
    const { container } = render(<Prose size="sm">Text</Prose>);
    expect(container.firstElementChild).toHaveAttribute('data-prose', 'sm');
    expect(container.firstElementChild).toHaveClass('text-body-md');
  });

  it('takes ref and native attributes', () => {
    const ref = vi.fn();
    const { container } = render(
      <Prose ref={ref} className="extra" data-testid="root">
        Text
      </Prose>,
    );
    expect(ref).toHaveBeenCalledWith(container.firstElementChild);
    expect(screen.getByTestId('root')).toHaveClass('extra');
  });
});
