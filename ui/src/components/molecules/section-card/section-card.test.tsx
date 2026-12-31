import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { SectionCard } from '@/components/molecules/section-card';

describe('SectionCard', () => {
  it('is a section with its heading first (WCAG 1.3.1)', () => {
    render(
      <SectionCard className="mt-2" data-testid="card" title="Follow-ups">
        Closing call
      </SectionCard>,
    );
    const card = screen.getByTestId('card');
    expect(card.tagName).toBe('SECTION');
    expect(card).toHaveClass('grid', 'mt-2');
    expect(screen.getByRole('heading', { level: 2, name: 'Follow-ups' })).toBeInTheDocument();
    expect(card).toHaveTextContent(/^Follow-ups\s*Closing call$/);
  });

  it('shows the badge, the description and the actions', () => {
    render(
      <SectionCard
        actions={<button type="button">Add</button>}
        badge={<span>3</span>}
        description="Those due this week."
        level={3}
        title="Follow-ups"
      >
        Closing call
      </SectionCard>,
    );
    expect(screen.getByRole('heading', { level: 3 })).toBeInTheDocument();
    expect(screen.getByText('3')).toBeInTheDocument();
    expect(screen.getByText('Those due this week.')).toHaveClass('w-tone--secondary');
    expect(screen.getByRole('button', { name: 'Add' })).toBeInTheDocument();
  });
});
