import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { List } from 'lucide-react';
import { SegmentedFilter } from '@/components/molecules/segmented-filter';

const options = [
  { value: 'list', label: 'List', icon: List, iconOnly: true },
  { value: 'grid', label: 'Grid' },
];

describe('SegmentedFilter', () => {
  it('is a named group of radios with the first one chosen (WCAG 1.3.1)', async () => {
    const onValueChange = vi.fn();
    render(
      <SegmentedFilter
        className="mt-2"
        label="View"
        name="view"
        onValueChange={onValueChange}
        options={options}
      />,
    );
    expect(screen.getByRole('radiogroup', { name: 'View' })).toHaveClass('mt-2');
    expect(screen.getByRole('radio', { name: 'List' })).toBeChecked();
    await userEvent.click(screen.getByRole('radio', { name: 'Grid' }));
    expect(screen.getByRole('radio', { name: 'Grid' })).toBeChecked();
    expect(screen.getByRole('radio', { name: 'Grid' })).toHaveAttribute('name', 'view');
    expect(onValueChange).toHaveBeenCalledWith('grid');
  });

  it('moves the choice with the arrow keys (WCAG 2.1.1)', async () => {
    render(<SegmentedFilter defaultValue="grid" label="View" options={options} />);
    await userEvent.tab();
    expect(screen.getByRole('radio', { name: 'Grid' })).toHaveFocus();
    await userEvent.keyboard('{ArrowLeft}');
    expect(screen.getByRole('radio', { name: 'List' })).toBeChecked();
  });

  it('follows the choice of the product, and may have no options', () => {
    const { rerender } = render(<SegmentedFilter label="View" options={options} value="grid" />);
    expect(screen.getByRole('radio', { name: 'Grid' })).toBeChecked();
    rerender(<SegmentedFilter label="View" options={[]} />);
    expect(screen.queryByRole('radio')).toBeNull();
  });
});
