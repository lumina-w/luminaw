import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { FloatingActions } from '@/components/molecules/floating-actions';

describe('FloatingActions', () => {
  it('is a named group in the corner (WCAG 4.1.2)', () => {
    render(
      <FloatingActions className="static" label="Quick actions">
        <a href="/help">Help</a>
      </FloatingActions>,
    );
    const group = screen.getByRole('group', { name: 'Quick actions' });
    expect(group).toHaveClass('static', 'bottom-6');
    expect(group).not.toHaveClass('fixed');
    expect(group).toContainElement(screen.getByRole('link', { name: 'Help' }));
  });
});
