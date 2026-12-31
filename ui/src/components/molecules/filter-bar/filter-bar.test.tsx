import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { FilterBar } from '@/components/molecules/filter-bar';

const items = [
  { value: 'a', label: 'A' },
  { value: 'b', label: 'B', count: 3 },
];

describe('FilterBar', () => {
  it('says which filters are on (WCAG 4.1.2)', () => {
    render(<FilterBar items={items} label="Topics" onChange={vi.fn()} selected={['a']} />);
    expect(screen.getByRole('list', { name: 'Topics' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'A' })).toHaveAttribute('aria-pressed', 'true');
    expect(screen.getByRole('button', { name: /^B/ })).toHaveAttribute('aria-pressed', 'false');
  });

  it('turns each filter on and off alone, by keyboard too (WCAG 2.1.1)', async () => {
    const onChange = vi.fn();
    render(<FilterBar className="mt-2" items={items} onChange={onChange} selected={['a']} />);
    expect(screen.getByRole('list')).toHaveClass('mt-2');
    await userEvent.click(screen.getByRole('button', { name: /^B/ }));
    expect(onChange).toHaveBeenLastCalledWith(['a', 'b']);
    screen.getByRole('button', { name: 'A' }).focus();
    await userEvent.keyboard(' ');
    expect(onChange).toHaveBeenLastCalledWith([]);
  });
});
