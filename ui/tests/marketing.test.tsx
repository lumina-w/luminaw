import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { Agenda, ProcessGuide } from '@/.';

describe('ProcessSteps, Agenda and ProcessGuide', () => {
  it('groups items by day and shows empty days', () => {
    render(
      <Agenda
        label="Follow-ups"
        days={[
          {
            id: 't',
            label: 'Today',
            dateTime: '2026-12-09',
            items: [
              {
                id: '1',
                title: 'Call Ana',
                time: '9:00',
                tone: 'danger',
                meta: 'WhatsApp',
                description: 'Proposal',
                actions: 'Done',
              },
            ],
          },
          { id: 'm', label: 'Tomorrow', items: [], empty: 'Nothing due' },
        ]}
      />,
    );
    expect(screen.getByRole('region', { name: 'Follow-ups' })).toBeInTheDocument();
    expect(screen.getByText('Call Ana')).toBeInTheDocument();
    expect(screen.getByText('Nothing due')).toBeInTheDocument();
  });

  it('toggles steps and reports progress', () => {
    const onToggle = vi.fn();
    render(
      <ProcessGuide
        title="Onboarding"
        progressLabel={(done, total) => `${done} of ${total}`}
        onToggle={onToggle}
        steps={[
          { id: 'a', name: 'Send proposal', title: 'Send proposal', done: true },
          { id: 'b', name: 'Sign', title: 'Sign', content: 'Use the template', meta: '1 day' },
        ]}
      />,
    );
    expect(screen.getByRole('progressbar', { name: '1 of 2' })).toBeInTheDocument();
    fireEvent.click(screen.getByRole('checkbox', { name: 'Sign' }));
    expect(onToggle).toHaveBeenCalledWith('b', true);
  });

  it('keeps steps read-only without a handler', () => {
    render(
      <ProcessGuide
        title="Guide"
        progressLabel={() => 'none'}
        readOnlyReason="Only the owner edits"
        steps={[{ id: 'a', name: 'Step', title: 'Step' }]}
      />,
    );
    const step = screen.getByRole('checkbox', { name: 'Step' });
    expect(step).toHaveAttribute('aria-disabled', 'true');
    expect(step).toHaveAccessibleDescription('Only the owner edits');
  });
});
