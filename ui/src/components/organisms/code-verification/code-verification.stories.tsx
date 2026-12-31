import type { Meta, StoryObj } from '@storybook/react-vite';
import { authCopy } from '@/components/auth-example';
import { CodeVerification } from '@/components/organisms/code-verification';

const copy = authCopy.en;

// Only Docs and Playground are listed; the other stories are tested and shown by the Docs page.
const meta = {
  title: 'Organisms/CodeVerification',
  component: CodeVerification,
  tags: ['beta'],
  args: { labels: copy.twoFactor, onSubmit: () => {} },
  decorators: [
    (Story) => (
      <div className="w-full max-w-lg">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof CodeVerification>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const Alternative: Story = { tags: ['!dev'], args: { onAlternative: () => {} } };
export const Email: Story = {
  tags: ['!dev'],
  args: { labels: copy.emailCode, onResend: () => {} },
};
export const ResendLocked: Story = {
  tags: ['!dev'],
  args: {
    labels: { ...copy.emailCode, resendIn: () => 'Resend in 0:42' },
    onResend: () => {},
    // Far enough ahead that the story never unlocks while it is on screen.
    resendAvailableAt: Date.now() + 86_400_000,
  },
};
export const Recovery: Story = {
  tags: ['!dev'],
  args: {
    alphanumeric: true,
    length: 10,
    labels: {
      code: 'Recovery code',
      codePlaceholder: 'a1b2c3d4e5',
      submit: 'Verify',
      pending: 'Checking the code',
      fillRequired: 'Enter the 10 characters of the code',
      alternative: 'Use the authenticator app',
    },
    onAlternative: () => {},
  },
};
export const Pending: Story = { tags: ['!dev'], args: { pending: true } };
