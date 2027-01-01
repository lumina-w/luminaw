import { render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { ListDetailPage } from '@/components/templates/list-detail-page';

const part = (name: string) => document.querySelector(`[data-part="${name}"]`);

describe('ListDetailPage', () => {
  it('names the region of the detail (WCAG 1.3.1)', () => {
    const { rerender } = render(<ListDetailPage>body</ListDetailPage>);
    expect(screen.queryByRole('complementary')).toBeNull();
    expect(part('body')).not.toHaveClass('@4xl:grid-cols-2');
    rerender(
      <ListDetailPage detail="detail" detailLabel="Client chosen">
        body
      </ListDetailPage>,
    );
    expect(screen.getByRole('complementary', { name: 'Client chosen' })).toHaveTextContent(
      'detail',
    );
    expect(part('body')).toHaveClass('@4xl:grid-cols-2');
  });

  it('keeps the order of the screen (WCAG 1.3.2)', () => {
    const { container } = render(
      <ListDetailPage detail=" detail" header="title " pagination=" pages" toolbar="filters ">
        body
      </ListDetailPage>,
    );
    expect(container).toHaveTextContent('title filters body pages detail');
  });

  it('leaves no space for a part that is not given', () => {
    const { rerender } = render(<ListDetailPage>body</ListDetailPage>);
    for (const name of ['toolbar', 'pagination']) expect(part(name)).toBeNull();
    rerender(
      <ListDetailPage pagination="p" toolbar="t">
        body
      </ListDetailPage>,
    );
    for (const name of ['toolbar', 'pagination']) expect(part(name)).toBeInTheDocument();
  });

  it('takes ref and native attributes', () => {
    const ref = vi.fn();
    const { container } = render(
      <ListDetailPage children="body" ref={ref} className="extra" data-testid="root" />,
    );
    expect(ref).toHaveBeenCalledWith(container.firstElementChild);
    expect(screen.getByTestId('root')).toHaveClass('extra');
  });
});
