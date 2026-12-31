import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { Byline } from '@/components/molecules/byline';

describe('Byline', () => {
  it('writes the name once and hides the avatar (WCAG 1.1.1)', () => {
    render(<Byline className="mt-2" meta="Editor" name="Ana Torres" />);
    expect(screen.getByText('Ana Torres')).toBeInTheDocument();
    expect(screen.getByText('Editor')).toHaveClass('w-text--caption', 'w-tone--secondary');
    expect(screen.getByText('AT').closest('[aria-hidden="true"]')).not.toBeNull();
    expect(screen.queryByRole('img')).toBeNull();
    expect(screen.queryByRole('link')).toBeNull();
  });

  it('links the name to the author (WCAG 2.4.4)', () => {
    render(<Byline href="/author" name="Ana Torres" />);
    expect(screen.getByRole('link', { name: 'Ana Torres' })).toHaveAttribute('href', '/author');
  });
});
