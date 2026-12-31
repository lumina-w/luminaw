import { render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { CaseStudy } from '@/components/organisms/case-study';

const sections = [
  { id: 'c', title: 'Challenge', content: 'Calls' },
  { id: 'a', title: 'Approach', content: 'A page' },
];

describe('CaseStudy', () => {
  it('is an article with a named region per section (WCAG 1.3.1)', () => {
    render(<CaseStudy title="Case" sections={sections} />);
    expect(screen.getByRole('article')).toBeInTheDocument();
    expect(screen.getByRole('heading', { level: 1, name: 'Case' })).toBeInTheDocument();
    expect(screen.getByRole('region', { name: 'Challenge' })).toHaveTextContent('Calls');
  });

  it('links each section from the index by its title (WCAG 2.4.4)', () => {
    const { rerender } = render(<CaseStudy title="Case" sections={sections} indexLabel="Index" />);
    expect(screen.getByRole('navigation', { name: 'Index' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Approach' })).toHaveAttribute('href', '#a');
    rerender(<CaseStudy title="Case" sections={sections} />);
    expect(screen.queryByRole('navigation')).toBeNull();
  });

  it('shows the optional parts', () => {
    render(
      <CaseStudy
        after="Next"
        brief={[{ id: 'r', label: 'Role', content: 'Backend' }]}
        cover="Cover"
        eyebrow="Client"
        results={[{ value: '3x', label: 'Faster' }]}
        resultsTitle="Results"
        sections={sections}
        summary="Short"
        title="Case"
      />,
    );
    for (const text of ['Next', 'Backend', 'Cover', 'Client', '3x', 'Results', 'Short'])
      expect(screen.getByText(text)).toBeVisible();
  });

  it('takes ref and native attributes', () => {
    const ref = vi.fn();
    const { container } = render(
      <CaseStudy title="Case" sections={sections} ref={ref} className="extra" data-testid="root" />,
    );
    expect(ref).toHaveBeenCalledWith(container.firstElementChild);
    expect(screen.getByTestId('root')).toHaveClass('extra');
  });
});
