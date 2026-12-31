import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { PageIntro } from '@/components/molecules/page-intro';

describe('PageIntro', () => {
  it('is the level 1 heading of the page (WCAG 1.3.1)', () => {
    render(
      <PageIntro className="mt-2" data-testid="intro" eyebrow="About" title="Hello">
        <p>A short introduction.</p>
      </PageIntro>,
    );
    expect(screen.getByRole('heading', { level: 1, name: 'Hello' })).toBeInTheDocument();
    expect(screen.getByTestId('intro').tagName).toBe('HEADER');
    expect(screen.getByTestId('intro')).toHaveClass('mt-2');
    expect(screen.getByText('A short introduction.').parentElement).toHaveClass('text-fg-muted');
  });

  it('changes the look of the title, never its level', () => {
    render(<PageIntro title="Hello" variant="heading-lg" />);
    expect(screen.getByRole('heading', { level: 1 })).toHaveClass('w-text--heading-lg');
  });
});
