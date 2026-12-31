import { render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { Agenda, type AgendaDay } from '@/components/organisms/agenda';

const days: AgendaDay[] = [
  {
    id: '1',
    label: 'Today',
    dateTime: '2026-12-09',
    items: [
      {
        id: 'a',
        title: 'Call',
        time: '10:30',
        dateTime: '10:30',
        tone: 'danger',
        status: 'Late',
        meta: 'Luis',
        description: 'Ask',
        actions: 'Done',
      },
      { id: 'b', title: 'Write' },
    ],
  },
  { id: '2', label: 'Tomorrow', items: [], empty: 'Free' },
];

describe('Agenda', () => {
  it('groups by day with headings, lists and times (WCAG 1.3.1)', () => {
    render(<Agenda label="Week" days={days} headingLevel={2} />);
    expect(screen.getByRole('region', { name: 'Week' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { level: 2, name: 'Tomorrow' })).toBeInTheDocument();
    expect(screen.getByText('Today')).toHaveAttribute('datetime', '2026-12-09');
    expect(screen.getByText('10:30')).toHaveAttribute('datetime', '10:30');
    expect(screen.getAllByRole('listitem')).toHaveLength(2);
    expect(screen.getByText('Free')).toBeVisible();
  });

  it('says the state in words besides the bar (WCAG 1.4.1)', () => {
    render(<Agenda label="Week" days={days} />);
    const [late, plain] = screen.getAllByRole('listitem');
    expect(late).toHaveAttribute('data-tone', 'danger');
    expect(plain).toHaveAttribute('data-tone', 'neutral');
    for (const text of ['Late', 'Luis', 'Ask', 'Done'])
      expect(screen.getByText(text)).toBeVisible();
  });

  it('takes ref and native attributes', () => {
    const ref = vi.fn();
    const { container } = render(
      <Agenda label="Week" days={days} ref={ref} className="extra" data-testid="root" />,
    );
    expect(ref).toHaveBeenCalledWith(container.firstElementChild);
    expect(screen.getByTestId('root')).toHaveClass('extra');
  });
});
