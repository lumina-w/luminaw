import type { Meta, StoryObj } from '@storybook/react-vite';
import { CreditCard, ShieldCheck, User } from 'lucide-react';
import { ResponsiveTabs } from '@/components/molecules/responsive-tabs';

// Only Docs and Playground are listed; the other stories are tested and shown by the Docs page.
const meta = {
  title: 'Molecules/ResponsiveTabs',
  component: ResponsiveTabs,
  tags: ['beta'],
  args: {
    label: 'Account settings',
    pickerLabel: 'Section',
    items: [
      { value: 'profile', label: 'Profile', icon: User, content: 'Your name and your photo.' },
      {
        value: 'security',
        label: 'Security',
        icon: ShieldCheck,
        content: 'Your password and your sessions.',
      },
      {
        value: 'billing',
        label: 'Billing',
        icon: CreditCard,
        content: 'Your plan and your invoices.',
      },
    ],
  },
  decorators: [
    (Story) => (
      <div className="w-full">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof ResponsiveTabs>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const Narrow: Story = {
  tags: ['!dev'],
  decorators: [
    (Story) => (
      <div className="w-80 max-w-full">
        <Story />
      </div>
    ),
  ],
};
export const Wide: Story = {
  tags: ['!dev'],
  decorators: [
    (Story) => (
      <div className="w-200">
        <Story />
      </div>
    ),
  ],
};
export const Focus: Story = {
  tags: ['!dev'],
  parameters: { pseudo: { focusVisible: ['[role=combobox]'] } },
  decorators: [
    (Story) => (
      <div className="w-80 max-w-full">
        <Story />
      </div>
    ),
  ],
};
export const Disabled: Story = {
  tags: ['!dev'],
  args: {
    items: [
      { value: 'profile', label: 'Profile', icon: User, content: 'Your name and your photo.' },
      {
        value: 'security',
        label: 'Security',
        icon: ShieldCheck,
        content: 'Your password and your sessions.',
      },
      {
        value: 'billing',
        label: 'Billing',
        icon: CreditCard,
        content: '',
        disabled: true,
        disabledReason: 'Only the owner sees it',
      },
    ],
  },
  decorators: [
    (Story) => (
      <div className="w-200">
        <Story />
      </div>
    ),
  ],
};
