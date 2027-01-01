import { render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { DashboardPage } from '@/components/templates/dashboard-page';

const part = (name: string) => document.querySelector(`[data-part="${name}"]`);

describe('DashboardPage', () => {
  it('keeps the order of the screen (WCAG 1.3.2)', () => {
    const { container } = render(
      <DashboardPage header="title " stats="figures ">
        body
      </DashboardPage>,
    );
    expect(container).toHaveTextContent('title figures body');
  });

  it('puts the panels in two columns, or in one', () => {
    const { rerender } = render(<DashboardPage>body</DashboardPage>);
    expect(part('stats')).toBeNull();
    expect(part('panels')).toHaveClass('@4xl:grid-cols-2');
    rerender(<DashboardPage columns={1}>body</DashboardPage>);
    expect(part('panels')).not.toHaveClass('@4xl:grid-cols-2');
    rerender(<DashboardPage stats="figures" />);
    expect(part('panels')).toBeNull();
  });

  it('takes ref and native attributes', () => {
    const ref = vi.fn();
    const { container } = render(
      <DashboardPage children="body" ref={ref} className="extra" data-testid="root" />,
    );
    expect(ref).toHaveBeenCalledWith(container.firstElementChild);
    expect(screen.getByTestId('root')).toHaveClass('extra');
  });
});
