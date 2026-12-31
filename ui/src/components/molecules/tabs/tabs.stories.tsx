import type { Meta, StoryObj } from '@storybook/react-vite';
import { CreditCard, ShieldCheck, User } from 'lucide-react';
import { Tabs } from '@/components/molecules/tabs';

// Only Docs and Playground are listed; the other stories are tested and shown by the Docs page.
const meta = {
  title: 'Molecules/Tabs',
  component: Tabs,
  tags: ['beta'],
  args: {
    label: 'Account settings',
    items: [
      { value: 'profile', label: 'Profile', icon: User, content: 'Your name and your photo.' },
      {
        value: 'security',
        label: 'Security',
        icon: ShieldCheck,
        content: 'Your password and your sessions.',
      },
    ],
  },
  decorators: [
    (Story) => (
      <div className="w-96 max-w-full">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof Tabs>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const Several: Story = {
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
        content: 'Your plan and your invoices.',
      },
    ],
  },
};
export const Hover: Story = {
  tags: ['!dev'],
  parameters: { pseudo: { hover: ['[role=tab]:nth-of-type(2)'] } },
};
export const Focus: Story = {
  tags: ['!dev'],
  parameters: { pseudo: { focusVisible: ['[role=tab]'] } },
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
  play: async ({ canvas, userEvent }) => {
    await userEvent.hover(canvas.getByRole('tab', { name: 'Billing' }));
  },
};
export const Narrow: Story = {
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
        content: 'Your plan and your invoices.',
      },
    ],
  },
  decorators: [
    (Story) => (
      <div className="w-60">
        <Story />
      </div>
    ),
  ],
};
