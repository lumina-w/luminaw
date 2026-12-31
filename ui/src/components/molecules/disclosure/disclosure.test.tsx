import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { Disclosure } from '@/components/molecules/disclosure';

describe('Disclosure', () => {
  it('shows and hides its content by keyboard (WCAG 2.1.1, 4.1.2)', async () => {
    const onOpenChange = vi.fn();
    render(
      <Disclosure
        className="mt-2"
        data-testid="plan"
        meta="2 items"
        onOpenChange={onOpenChange}
        summary="Details"
      >
        Panel body
      </Disclosure>,
    );
    expect(screen.getByTestId('plan')).toHaveClass('mt-2');
    const button = screen.getByRole('button', { name: /Details/ });
    const region = document.getElementById(button.getAttribute('aria-controls')!)!;
    expect(button).toHaveAttribute('aria-expanded', 'false');
    expect(region).toHaveAttribute('inert');
    await userEvent.tab();
    await userEvent.keyboard('{Enter}');
    expect(button).toHaveAttribute('aria-expanded', 'true');
    expect(region).not.toHaveAttribute('inert');
    expect(screen.getByRole('region', { name: /Details/ })).toHaveTextContent('Panel body');
    expect(onOpenChange).toHaveBeenCalledWith(true);
    await userEvent.keyboard(' ');
    expect(onOpenChange).toHaveBeenLastCalledWith(false);
  });

  it('can sit in the outline of the page (WCAG 1.3.1)', () => {
    render(
      <Disclosure defaultOpen headingLevel={3} id="plan" indicator="plus" summary="Details">
        Body
      </Disclosure>,
    );
    const button = screen.getByRole('button', { name: 'Details' });
    expect(screen.getByRole('heading', { level: 3 })).toContainElement(button);
    expect(button).toHaveAttribute('id', 'plan-trigger');
    expect(button).toHaveAttribute('aria-expanded', 'true');
  });

  it('follows the state of the product', async () => {
    const onOpenChange = vi.fn();
    render(
      <Disclosure onOpenChange={onOpenChange} open={false} summary="Details">
        Body
      </Disclosure>,
    );
    await userEvent.click(screen.getByRole('button'));
    expect(onOpenChange).toHaveBeenCalledWith(true);
    expect(screen.getByRole('button')).toHaveAttribute('aria-expanded', 'false');
  });

  it('stays reachable while disabled and says why', async () => {
    const onOpenChange = vi.fn();
    render(
      <Disclosure
        disabled
        disabledReason="Choose a plan first"
        onOpenChange={onOpenChange}
        summary="Details"
      >
        Body
      </Disclosure>,
    );
    const button = screen.getByRole('button', { name: 'Details' });
    await userEvent.click(button);
    expect(onOpenChange).not.toHaveBeenCalled();
    expect(button).toHaveAttribute('aria-disabled', 'true');
    expect(button).toHaveAccessibleDescription('Choose a plan first');
  });
});
