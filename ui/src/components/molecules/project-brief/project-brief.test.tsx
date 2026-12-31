import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { ProjectBrief } from '@/components/molecules/project-brief';

describe('ProjectBrief', () => {
  it('is a list of terms with their answers (WCAG 1.3.1)', () => {
    render(
      <ProjectBrief
        className="mt-2"
        compact
        items={[{ id: 'problem', label: 'Problem', content: 'Slow' }]}
      />,
    );
    expect(screen.getByRole('term')).toHaveTextContent('Problem');
    expect(screen.getByRole('definition')).toHaveTextContent('Slow');
    expect(screen.getByText('Problem').closest('dl')).toHaveClass('gap-3', 'mt-2');
  });
});
