import { fireEvent, render, screen, within } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { StageBoard, type StageBoardProps } from '@/components/organisms/stage-board';

const props: StageBoardProps = {
  label: 'Sales',
  columns: [
    { id: 'a', title: 'New', summary: '$ 10', cards: [{ id: 'x', name: 'X', content: 'Card' }] },
    { id: 'b', title: 'Won', cards: [], empty: 'Nobody' },
    { id: 'c', title: 'Lost', cards: [] },
  ],
  moveLabel: (card) => `Move ${card.name}`,
  moveToLabel: (column) => `Move to ${column.title}`,
};
const carry = (id: string) => ({ dataTransfer: { getData: () => id } });

describe('StageBoard', () => {
  it('has a region per stage with a title and a list (WCAG 1.3.1)', () => {
    render(<StageBoard {...props} />);
    const stage = within(screen.getByRole('region', { name: 'New' }));
    expect(stage.getByRole('heading', { level: 3, name: 'New' })).toBeInTheDocument();
    expect(stage.getByRole('listitem')).toHaveTextContent('Card');
    expect(stage.getByText('$ 10')).toBeVisible();
    expect(screen.getByText('Nobody')).toBeVisible();
  });

  it('takes the focus so the arrow keys scroll it (WCAG 2.1.1)', () => {
    render(<StageBoard {...props} />);
    expect(screen.getByRole('region', { name: 'Sales' })).toHaveAttribute('tabindex', '0');
  });

  it('moves a card with its menu (WCAG 2.5.7)', () => {
    const onMove = vi.fn();
    render(<StageBoard {...props} onMove={onMove} />);
    fireEvent.click(screen.getByRole('button', { name: 'Move X' }));
    fireEvent.click(screen.getByRole('menuitem', { name: 'Move to Won' }));
    expect(onMove).toHaveBeenCalledExactlyOnceWith('x', 'b');
  });

  it('moves a card by dragging it', () => {
    const onMove = vi.fn();
    render(<StageBoard {...props} onMove={onMove} />);
    const setData = vi.fn();
    fireEvent.dragStart(screen.getByRole('listitem'), { dataTransfer: { setData } });
    expect(setData).toHaveBeenCalledWith('text/plain', 'x');
    const target = screen.getByRole('region', { name: 'Won' });
    fireEvent.dragOver(target, carry('x'));
    expect(target).toHaveAttribute('data-over');
    fireEvent.dragLeave(target);
    expect(target).not.toHaveAttribute('data-over');
    fireEvent.drop(target, carry('x'));
    expect(onMove).toHaveBeenCalledExactlyOnceWith('x', 'b');
    fireEvent.drop(target, carry(''));
    expect(onMove).toHaveBeenCalledOnce();
  });

  it('only shows the cards without a way to move them', () => {
    render(<StageBoard {...props} />);
    const target = screen.getByRole('region', { name: 'Won' });
    fireEvent.dragOver(target, carry('x'));
    fireEvent.drop(target, carry('x'));
    expect(target).not.toHaveAttribute('data-over');
    expect(screen.queryByRole('button')).toBeNull();
    expect(screen.getByRole('listitem')).toHaveAttribute('draggable', 'false');
  });

  it('takes ref and native attributes', () => {
    const ref = vi.fn();
    const { container } = render(
      <StageBoard {...props} ref={ref} className="extra" data-testid="root" />,
    );
    expect(ref).toHaveBeenCalledWith(container.firstElementChild);
    expect(screen.getByTestId('root')).toHaveClass('extra');
  });
});
