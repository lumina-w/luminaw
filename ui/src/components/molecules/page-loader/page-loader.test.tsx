import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { PageLoader } from '@/components/molecules/page-loader';

const cover = () => document.querySelector('[data-page-loader]');

describe('PageLoader', () => {
  it('covers the page and says what is loading (WCAG 1.1.1, 4.1.3)', () => {
    const { rerender } = render(
      <PageLoader active className="mt-2" label="Loading the page" mark="/mark.png" />,
    );
    expect(cover()).toHaveAttribute('data-active');
    expect(cover()).toHaveAttribute('aria-hidden', 'true');
    expect(cover()).toHaveClass('mt-2');
    expect(document.querySelector('[data-page-loader-bar]')).not.toBeNull();
    expect(screen.getByRole('status')).toHaveTextContent('Loading the page');
    rerender(
      <PageLoader active={false} label="Loading the page" mark="/mark.png" progress={false} />,
    );
    expect(cover()).not.toHaveAttribute('data-active');
    expect(document.querySelector('[data-page-loader-bar]')).toBeNull();
    expect(screen.getByRole('status')).toBeEmptyDOMElement();
  });
});
