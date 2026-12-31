import { render, screen } from '@testing-library/react';
import { Check } from 'lucide-react';
import { describe, expect, it, vi } from 'vitest';
import { Timeline, type TimelineItem } from '@/components/organisms/timeline';

const items: TimelineItem[] = [
  { id: '1', title: 'Opened', time: '10:02', dateTime: '2026-12-14T10:02', tone: 'danger' },
  { id: '2', title: 'Restored', time: '10:40', icon: Check, actor: 'Ana', description: 'Back' },
];

describe('Timeline', () => {
  it('is a named list with machine-readable times (WCAG 1.3.1)', () => {
    render(<Timeline label="History" items={items} />);
    expect(screen.getByRole('list', { name: 'History' })).toBeInTheDocument();
    expect(screen.getAllByRole('listitem')).toHaveLength(2);
    expect(screen.getByText('10:02')).toHaveAttribute('datetime', '2026-12-14T10:02');
  });

  it('hides the marker and says the event in words (WCAG 1.4.1)', () => {
    render(<Timeline label="History" items={items} />);
    const [first] = screen.getAllByRole('listitem');
    expect(first).toHaveAttribute('data-tone', 'danger');
    expect(first?.firstElementChild).toHaveAttribute('aria-hidden', 'true');
    expect(first).toHaveTextContent('Opened');
  });

  it('shows the icon, the person and the description when given', () => {
    render(<Timeline label="History" items={items} />);
    const last = screen.getAllByRole('listitem')[1];
    expect(last?.querySelector('svg')).not.toBeNull();
    expect(last).toHaveTextContent('Ana');
    expect(last).toHaveTextContent('Back');
  });

  it('takes ref and native attributes', () => {
    const ref = vi.fn();
    const { container } = render(
      <Timeline label="History" items={items} ref={ref} className="extra" data-testid="root" />,
    );
    expect(ref).toHaveBeenCalledWith(container.firstElementChild);
    expect(screen.getByTestId('root')).toHaveClass('extra');
  });
});
