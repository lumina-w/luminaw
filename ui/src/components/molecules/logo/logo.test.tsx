import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { brandNames, Logo } from '@/components/molecules/logo';

describe('Logo', () => {
  it('writes the name of the brand and hides the mark (WCAG 1.1.1)', () => {
    const { container } = render(<Logo brand="lumina-w" product="Docs" src="/m.png" />);
    expect(container).toHaveTextContent(`${brandNames['lumina-w']} Docs`);
    expect(container.querySelector('img')).toHaveAttribute('alt', '');
    expect(screen.queryByRole('link')).toBeNull();
  });

  it('links home by the name of the brand (WCAG 2.4.4)', () => {
    render(<Logo brand="wavival" className="mt-2" href="/" size="sm" src="/m.png" />);
    const link = screen.getByRole('link', { name: brandNames.wavival });
    expect(link).toHaveAttribute('href', '/');
    expect(link).toHaveClass('text-[1rem]', 'mt-2');
  });
});
