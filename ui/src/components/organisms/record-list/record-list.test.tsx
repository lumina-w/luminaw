import { render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { RecordList } from '@/components/organisms/record-list';

const items = [
  {
    id: '1',
    title: 'Bakery',
    href: '/1',
    media: 'Photo',
    badges: 'Sent',
    description: 'Five pages',
    meta: 'Today',
    actions: 'Open',
  },
  { id: '2', title: 'Florist' },
];

describe('RecordList', () => {
  it('is a named list with headings (WCAG 1.3.1)', () => {
    render(<RecordList label="Proposals" items={items} level={2} variant="cards" />);
    expect(screen.getByRole('list', { name: 'Proposals' })).toHaveAttribute(
      'data-record-list',
      'cards',
    );
    expect(screen.getAllByRole('listitem')).toHaveLength(2);
    expect(screen.getByRole('heading', { level: 2, name: 'Florist' })).toBeInTheDocument();
  });

  it('names each link with its record (WCAG 2.4.4)', () => {
    render(<RecordList label="Proposals" items={items} />);
    expect(screen.getByRole('link', { name: 'Bakery' })).toHaveAttribute('href', '/1');
    for (const text of ['Photo', 'Sent', 'Five pages', 'Today', 'Open'])
      expect(screen.getByText(text)).toBeVisible();
  });

  it('shows what takes its place with no records', () => {
    render(<RecordList label="Proposals" items={[]} empty="None yet" />);
    expect(screen.getByText('None yet')).toBeVisible();
    expect(screen.queryByRole('list')).toBeNull();
  });

  it('takes ref and native attributes', () => {
    const ref = vi.fn();
    const { container } = render(
      <RecordList label="Proposals" items={items} ref={ref} className="extra" data-testid="root" />,
    );
    expect(ref).toHaveBeenCalledWith(container.firstElementChild);
    expect(screen.getByTestId('root')).toHaveClass('extra');
  });
});
