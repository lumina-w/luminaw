import { act, fireEvent, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { User } from 'lucide-react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { Tabs } from '@/components/molecules/tabs';

const items = [
  {
    value: 'off',
    label: 'Off',
    icon: User,
    content: 'Nothing',
    disabled: true,
    disabledReason: 'Owners only',
  },
  { value: 'a', label: 'Profile', icon: User, content: 'Profile panel' },
  { value: 'b', label: 'Security', icon: User, content: 'Security panel' },
  { value: 'c', label: 'Billing', icon: User, content: 'Billing panel' },
];

afterEach(() => {
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
});

describe('Tabs', () => {
  it('links each tab with its panel (WCAG 1.3.1)', () => {
    render(<Tabs className="mt-2" data-testid="tabs" items={items} label="Account" />);
    expect(screen.getByTestId('tabs')).toHaveClass('mt-2');
    expect(screen.getByRole('tablist', { name: 'Account' })).toBeInTheDocument();
    expect(screen.getByRole('tab', { name: 'Profile' })).toHaveAttribute('aria-selected', 'true');
    expect(screen.getByRole('tabpanel', { name: 'Profile' })).toHaveTextContent('Profile panel');
    expect(screen.getByText('Security panel')).not.toBeVisible();
  });

  it('moves and selects with the arrows, Home and End (WCAG 2.1.1)', async () => {
    const onValueChange = vi.fn();
    render(<Tabs items={items} label="Account" onValueChange={onValueChange} />);
    const tab = (name: string) => screen.getByRole('tab', { name });
    await userEvent.tab();
    expect(tab('Profile')).toHaveFocus();
    await userEvent.keyboard('{ArrowRight}');
    expect(tab('Security')).toHaveFocus();
    expect(onValueChange).toHaveBeenLastCalledWith('b');
    await userEvent.keyboard('{End}{ArrowRight}');
    expect(tab('Profile')).toHaveFocus();
    await userEvent.keyboard('{ArrowLeft}');
    expect(tab('Billing')).toHaveAttribute('aria-selected', 'true');
    await userEvent.keyboard('{Home}x');
    expect(tab('Profile')).toHaveFocus();
    await userEvent.tab();
    expect(screen.getByRole('tabpanel', { name: 'Profile' })).toHaveFocus();
  });

  it('never selects a disabled tab and says why (WCAG 4.1.2)', async () => {
    const onValueChange = vi.fn();
    render(<Tabs defaultValue="off" items={items} label="Account" onValueChange={onValueChange} />);
    const off = screen.getByRole('tab', { name: 'Off' });
    expect(off).toHaveAttribute('aria-disabled', 'true');
    expect(off).toHaveAccessibleDescription('Owners only');
    await userEvent.click(off);
    expect(onValueChange).not.toHaveBeenCalled();
    expect(screen.getByRole('tabpanel', { name: 'Profile' })).toBeVisible();
  });

  it('follows the tab of the product or starts on another one', () => {
    const { unmount } = render(<Tabs items={items} label="Account" value="c" />);
    expect(screen.getByRole('tab', { name: 'Billing' })).toHaveAttribute('tabindex', '0');
    unmount();
    render(<Tabs defaultValue="b" items={items} label="Account" />);
    expect(screen.getByRole('tab', { name: 'Security' })).toHaveAttribute('aria-selected', 'true');
  });

  it('takes the height of the selected panel', () => {
    const observers: (() => void)[] = [];
    vi.stubGlobal(
      'ResizeObserver',
      class {
        constructor(callback: () => void) {
          observers.push(callback);
        }
        observe() {}
        disconnect() {}
      },
    );
    vi.spyOn(HTMLElement.prototype, 'offsetHeight', 'get').mockImplementation(function (
      this: HTMLElement,
    ) {
      return this.textContent === 'Security panel' ? 300 : 40;
    });
    render(<Tabs data-testid="tabs" items={items} label="Account" />);
    const area = screen.getByTestId('tabs').lastElementChild as HTMLElement;
    act(() => observers.at(-1)!());
    expect(area.style.height).toBe('40px');
    expect(area).not.toHaveAttribute('data-resizing');
    fireEvent.click(screen.getByRole('tab', { name: 'Security' }));
    act(() => observers.at(-1)!());
    expect(area.style.height).toBe('300px');
    expect(area).toHaveAttribute('data-resizing');
    fireEvent.transitionEnd(screen.getByRole('tabpanel', { name: 'Security' }));
    expect(area).toHaveAttribute('data-resizing');
    fireEvent.transitionEnd(area);
    expect(area).not.toHaveAttribute('data-resizing');
  });
});
