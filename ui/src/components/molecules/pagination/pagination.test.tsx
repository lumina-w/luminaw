import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { Pagination, type PaginationProps } from '@/components/molecules/pagination';

const base: PaginationProps = {
  firstPageReason: 'This is the first page',
  label: 'Pages of clients',
  lastPageReason: 'This is the last page',
  nextLabel: 'Next',
  onPageChange: () => undefined,
  page: 1,
  pageCount: 5,
  pageLabel: (page) => `Page ${page}`,
  previousLabel: 'Previous',
  status: 'Page 1 of 5',
};
const numbers = () =>
  screen.getAllByRole('listitem', { hidden: true }).map((item) => item.textContent);

describe('Pagination', () => {
  it('is a named landmark that marks the current page (WCAG 1.3.1, 2.4.8)', () => {
    render(<Pagination {...base} className="mt-2" page={2} />);
    expect(screen.getByRole('navigation', { name: 'Pages of clients' })).toHaveClass('mt-2');
    expect(screen.getByRole('button', { name: 'Page 2' })).toHaveAttribute('aria-current', 'page');
    expect(screen.getByRole('button', { name: 'Page 1' })).not.toHaveAttribute('aria-current');
  });

  it('asks for another page, never for the current one', async () => {
    const onPageChange = vi.fn();
    render(<Pagination {...base} onPageChange={onPageChange} page={2} />);
    await userEvent.click(screen.getByRole('button', { name: 'Page 2' }));
    expect(onPageChange).not.toHaveBeenCalled();
    await userEvent.click(screen.getByRole('button', { name: 'Page 4' }));
    await userEvent.click(screen.getByRole('button', { name: 'Previous' }));
    await userEvent.click(screen.getByRole('button', { name: 'Next' }));
    expect(onPageChange.mock.calls).toEqual([[4], [1], [3]]);
  });

  it.each([
    [1, 'Previous', 'This is the first page'],
    [5, 'Next', 'This is the last page'],
  ])('says why it stops on page %s (WCAG 4.1.2)', async (page, name, reason) => {
    const onPageChange = vi.fn();
    render(<Pagination {...base} onPageChange={onPageChange} page={page} />);
    const button = screen.getByRole('button', { name });
    expect(button).toHaveAttribute('aria-disabled', 'true');
    expect(button).toHaveAccessibleDescription(reason);
    await userEvent.click(button);
    expect(onPageChange).not.toHaveBeenCalled();
  });

  it('announces where the person is (WCAG 4.1.3)', () => {
    render(<Pagination {...base} />);
    expect(screen.getByRole('status')).toHaveTextContent('Page 1 of 5');
  });

  it('keeps at most seven places', () => {
    const { rerender } = render(<Pagination {...base} page={2} pageCount={20} />);
    expect(numbers()).toEqual(['1', '2', '3', '4', '5', '…', '20']);
    rerender(<Pagination {...base} page={10} pageCount={20} />);
    expect(numbers()).toEqual(['1', '…', '9', '10', '11', '…', '20']);
    rerender(<Pagination {...base} page={19} pageCount={20} />);
    expect(numbers()).toEqual(['1', '…', '16', '17', '18', '19', '20']);
  });

  it('shows nothing for a single page', () => {
    const { container } = render(<Pagination {...base} pageCount={1} />);
    expect(container).toBeEmptyDOMElement();
  });
});
