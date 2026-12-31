import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { Quote } from '@/components/molecules/quote';

describe('Quote', () => {
  it('is a figure with its quotation, source and caption (WCAG 1.3.1)', () => {
    render(
      <Quote attribution="Ana" className="mt-2" source="https://example.com" variant="pull">
        Less, but better.
      </Quote>,
    );
    const figure = screen.getByRole('figure');
    expect(figure).toHaveAttribute('data-quote', 'pull');
    expect(figure).toHaveClass('mt-2');
    expect(figure.querySelector('blockquote')).toHaveAttribute('cite', 'https://example.com');
    expect(screen.getByText('Ana').tagName).toBe('FIGCAPTION');
  });

  it.each([
    ['block', 'quote-sm'],
    ['pull', 'quote-md'],
    ['statement', 'quote-lg'],
  ] as const)('writes %s in the %s style', (variant, style) => {
    render(<Quote variant={variant}>Less</Quote>);
    expect(screen.getByText('Less')).toHaveClass(`w-text--${style}`);
    expect(screen.getByRole('figure').querySelector('figcaption')).toBeNull();
  });
});
