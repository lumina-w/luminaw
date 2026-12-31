import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { SectionHeader } from '@/components/molecules/section-header';

describe('SectionHeader', () => {
  it('is a heading of the level of the page outline (WCAG 1.3.1)', () => {
    render(
      <SectionHeader
        className="mt-2"
        data-testid="header"
        index={1}
        label="Work"
        title="Projects"
      />,
    );
    expect(screen.getByRole('heading', { level: 2, name: 'Projects' })).toBeInTheDocument();
    expect(screen.getByTestId('header')).toHaveClass('grid', 'mt-2');
    expect(screen.getByText('01')).toBeInTheDocument();
    expect(screen.getByText('Work')).toBeInTheDocument();
  });

  it('writes only the title when it has nothing else', () => {
    render(<SectionHeader data-testid="header" level={3} title="Projects" />);
    expect(screen.getByRole('heading', { level: 3 })).toBeInTheDocument();
    expect(screen.getByTestId('header').children).toHaveLength(1);
  });

  it('shows the introduction and what follows it', () => {
    render(
      <SectionHeader intro="All of them." title="Projects">
        <a href="/projects">See all</a>
      </SectionHeader>,
    );
    expect(screen.getByText('All of them.')).toHaveClass('text-fg-muted');
    expect(screen.getByRole('link', { name: 'See all' })).toBeInTheDocument();
  });
});
