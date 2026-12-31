import type { Meta, StoryObj } from '@storybook/react-vite';
import { ArrowRight } from 'lucide-react';
import { Button } from '@/components/atoms/button';
import { authCopy } from '@/components/auth-example';
import { SignUpForm } from '@/components/organisms/sign-up-form';
import { Invitation } from '@/components/organisms/invitation';

// Only Docs and Playground are listed; the other stories are tested and shown by the Docs page.
const meta = {
  title: 'Organisms/Invitation',
  component: Invitation,
  tags: ['beta'],
  args: {
    status: 'valid',
    inviter: { name: 'Ana Torres' },
    title: 'Ana Torres invited you to the team',
    description: 'Create your account to accept.',
    facts: [
      { id: 'role', label: 'Role', value: 'Sales' },
      { id: 'until', label: 'Valid until', value: '12 December' },
    ],
  },
  decorators: [
    (Story) => (
      <div className="w-full max-w-2xl">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof Invitation>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const OnlyTitle: Story = {
  tags: ['!dev'],
  args: { inviter: undefined, facts: undefined, description: undefined },
};
export const WithForm: Story = {
  tags: ['!dev'],
  args: { children: <SignUpForm labels={authCopy.en.signUp} onSubmit={() => undefined} /> },
};
export const Expired: Story = {
  tags: ['!dev'],
  args: {
    status: 'expired',
    unavailable: { title: 'This invitation expired', description: 'Ask Ana for a new one.' },
  },
};
export const Used: Story = {
  tags: ['!dev'],
  args: {
    status: 'used',
    unavailable: {
      title: 'You already accepted this invitation',
      description: 'Sign in with your account.',
      action: <Button icon={ArrowRight}>Sign in</Button>,
    },
  },
};
