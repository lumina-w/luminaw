import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { ChipList } from '@/components/molecules/chip-list';

describe('ChipList', () => {
  it('is a named list of static chips (WCAG 1.3.1)', () => {
    render(
      <ChipList
        className="mt-2"
        items={[
          { value: 'design', label: 'Design', count: 2 },
          { value: 'code', label: 'Code' },
        ]}
        label="Topics"
      />,
    );
    expect(screen.getByRole('list', { name: 'Topics' })).toHaveClass('flex-wrap', 'mt-2');
    expect(screen.getAllByRole('listitem')).toHaveLength(2);
    expect(screen.getByText('2')).toBeInTheDocument();
    expect(screen.queryByRole('button')).toBeNull();
  });
});
