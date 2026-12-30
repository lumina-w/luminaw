import { fireEvent, render } from '@testing-library/react';
import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import { Avatar, initials } from '@/components/atoms/avatar';
import { modes, pairContrast } from '@/tokens/contrast';

const photo = (container: HTMLElement) => container.querySelector('img');

describe('Avatar', () => {
  it('takes the first letter of the first and the last word', () => {
    expect(initials('ana maria torres')).toBe('AT');
    expect(initials('Acme')).toBe('A');
    expect(initials('  ')).toBe('');
  });

  it('is decoration: hidden, with an empty alt on the photo (WCAG 1.1.1)', () => {
    const { container, rerender } = render(<Avatar name="Ana Torres" />);
    expect(container.firstElementChild).toHaveAttribute('aria-hidden', 'true');
    expect(container).toHaveTextContent('AT');
    rerender(<Avatar name="Ana Torres" src="/ana.png" />);
    expect(container.firstElementChild).toHaveAttribute('aria-hidden', 'true');
    expect(photo(container)).toHaveAttribute('alt', '');
    expect(container).toHaveTextContent('');
  });

  it('reserves the space of the photo and loads it lazily unless told otherwise', () => {
    const { container, rerender } = render(<Avatar name="Ana Torres" src="/ana.png" />);
    expect(photo(container)).toHaveAttribute('width', '40');
    expect(photo(container)).toHaveAttribute('height', '40');
    expect(photo(container)).toHaveAttribute('loading', 'lazy');
    rerender(<Avatar loading="eager" name="Ana Torres" size="xl" src="/ana.png" />);
    expect(photo(container)).toHaveAttribute('width', '104');
    expect(photo(container)).toHaveAttribute('loading', 'eager');
  });

  it('shows the initials when the photo cannot load, and tries a new one', () => {
    const { container, rerender } = render(<Avatar name="Ana Torres" src="/gone.png" />);
    fireEvent.error(photo(container) as HTMLImageElement);
    expect(photo(container)).toBeNull();
    expect(container).toHaveTextContent('AT');
    rerender(<Avatar name="Ana Torres" src="/new.png" />);
    expect(photo(container)).toHaveAttribute('src', '/new.png');
  });

  it('has one class per size', () => {
    for (const size of ['sm', 'md', 'lg', 'xl'] as const)
      expect(renderToStaticMarkup(<Avatar name="Ana" size={size} />)).toContain(
        `size-(--w-size-avatar-${size})`,
      );
  });

  it('keeps the initials at 4.5:1 on their fill, in both themes (WCAG 1.4.3)', () => {
    for (const mode of modes)
      expect(
        pairContrast({ foreground: 'text-link', background: 'accent-subtle' }, mode),
      ).toBeGreaterThanOrEqual(4.5);
  });
});
