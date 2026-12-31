import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { ProcessGuide } from '@/.';

describe('ProcessSteps, Agenda and ProcessGuide', () => {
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
