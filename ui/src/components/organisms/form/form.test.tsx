import { fireEvent, render, screen } from '@testing-library/react';
import type { SubmitEvent } from 'react';
import { describe, expect, it, vi } from 'vitest';
import { Form } from '@/components/organisms/form';

describe('Form', () => {
  it('has its title before the fields (WCAG 1.3.1)', () => {
    const { container } = render(
      <Form title="New client" description="Later" submitLabel="Save" cancel={<p>Leave</p>}>
        <p>Fields</p>
      </Form>,
    );
    expect(screen.getByRole('heading', { level: 2, name: 'New client' })).toBeInTheDocument();
    expect(container).toHaveTextContent('New clientLaterFieldsLeaveSave');
  });

  it('keeps its name and waits while it sends (WCAG 4.1.2)', () => {
    const { rerender } = render(
      <Form submitLabel="Save" pending pendingLabel="Saving">
        <p>Fields</p>
      </Form>,
    );
    const button = screen.getByRole('button', { name: 'Save' });
    expect(button).toHaveAttribute('aria-disabled', 'true');
    expect(button).toHaveAccessibleDescription('Saving');
    expect(screen.queryByRole('heading')).toBeNull();
    rerender(
      <Form submitLabel="Save" pending>
        <p>Fields</p>
      </Form>,
    );
    expect(button).toHaveAccessibleDescription('Save');
  });

  it('sends with its button', () => {
    const onSubmit = vi.fn((event: SubmitEvent) => event.preventDefault());
    render(
      <Form submitLabel="Save" onSubmit={onSubmit}>
        <p>Fields</p>
      </Form>,
    );
    fireEvent.click(screen.getByRole('button', { name: 'Save' }));
    expect(onSubmit).toHaveBeenCalledOnce();
  });

  it('takes ref and native attributes', () => {
    const ref = vi.fn();
    const { container } = render(
      <Form submitLabel="Save" children="Fields" ref={ref} className="extra" data-testid="root" />,
    );
    expect(ref).toHaveBeenCalledWith(container.firstElementChild);
    expect(screen.getByTestId('root')).toHaveClass('extra');
  });
});
