import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { Figure } from '@/components/molecules/figure';

describe('Figure', () => {
  it('describes its image and ties the caption to it (WCAG 1.1.1, 1.3.1)', () => {
    render(<Figure alt="A person at a desk" caption="Fig. 01" className="w-40" src="/a.png" />);
    const figure = screen.getByRole('figure');
    expect(figure).toHaveClass('w-40');
    expect(figure.querySelector('figcaption')).toHaveTextContent('Fig. 01');
    const image = screen.getByRole('img', { name: 'A person at a desk' });
    expect(image).toHaveAttribute('src', '/a.png');
    expect(image).toHaveAttribute('loading', 'lazy');
  });

  it('crops the image to the ratio and can carry the brand bar', () => {
    const { rerender } = render(<Figure alt="" ratio="4/5" accentBar src="/a.png" />);
    const frame = screen.getByRole('figure').firstElementChild;
    expect(frame).toHaveAttribute('data-figure-frame', '4/5');
    expect(frame).toHaveClass('aspect-4/5', 'border-b-accent');
    rerender(<Figure alt="" loading="eager" src="/a.png" />);
    expect(frame).not.toHaveClass('border-b-accent');
    expect(screen.getByRole('figure').querySelector('figcaption')).toBeNull();
    expect(screen.getByRole('figure').querySelector('img')).toHaveAttribute('loading', 'eager');
  });
});
