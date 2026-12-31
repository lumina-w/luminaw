import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { User } from 'lucide-react';
import { ResponsiveTabs } from '@/components/molecules/responsive-tabs';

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
];

describe('ResponsiveTabs', () => {
  it('moves the tabs and the select together (WCAG 1.4.10)', async () => {
    const onValueChange = vi.fn();
    render(
      <ResponsiveTabs
        className="mt-2"
        data-testid="tabs"
        items={items}
        label="Account"
        onValueChange={onValueChange}
        pickerLabel="Section"
      />,
    );
    expect(screen.getByTestId('tabs')).toHaveClass('@container', 'mt-2');
    const picker = screen.getByRole('combobox', { name: 'Section' });
    expect(picker).toHaveTextContent('Profile');
    await userEvent.click(screen.getByRole('tab', { name: 'Security' }));
    expect(onValueChange).toHaveBeenLastCalledWith('b');
    expect(picker).toHaveTextContent('Security');
    await userEvent.click(picker);
    await userEvent.click(screen.getByRole('option', { name: 'Profile' }));
    expect(screen.getByRole('tabpanel', { name: 'Profile' })).toBeVisible();
    expect(screen.getAllByText('Profile panel')).toHaveLength(1);
  });

  it('follows the choice of the product', () => {
    render(<ResponsiveTabs items={items} label="Account" pickerLabel="Section" value="b" />);
    expect(screen.getByRole('tab', { name: 'Security' })).toHaveAttribute('aria-selected', 'true');
  });
});
