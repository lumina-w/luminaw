import type { Meta, StoryObj } from '@storybook/react-vite';
import { authCopy } from '@/components/auth-example';
import { fireEvent } from 'storybook/test';
import { PasswordRecovery } from '@/components/organisms/password-recovery';

const copy = authCopy.en;

// Only Docs and Playground are listed; the other stories are tested and shown by the Docs page.
const meta = {
  title: 'Organisms/PasswordRecovery',
  component: PasswordRecovery,
  tags: ['beta'],
  args: {
    labels: copy.recovery,
    step: 'verify',
    onSendCode: () => undefined,
    onVerify: () => undefined,
    onReset: () => undefined,
  },
  decorators: [
    (Story) => (
      <div className="w-full max-w-2xl">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof PasswordRecovery>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const OneMethod: Story = { tags: ['!dev'], args: { methods: ['authenticator'] } };
export const WithWaysOut: Story = {
  tags: ['!dev'],
  args: { onCancel: () => undefined, onLostAccess: () => undefined },
};
export const CodeSent: Story = {
  tags: ['!dev'],
  args: {
    methods: ['email'],
    codeSentAt: Date.now() + 86_400_000,
    labels: { ...copy.recovery, resendIn: () => 'Resend in 0:42' },
  },
};
export const NewPassword: Story = { tags: ['!dev'], args: { step: 'reset' } };
export const Invalid: Story = {
  tags: ['!dev'],
  parameters: { docs: { story: { autoplay: true } } },
  args: { step: 'reset' },
  play: ({ canvas }) => {
    fireEvent.change(canvas.getByLabelText(/^New password/), { target: { value: 'short' } });
    fireEvent.change(canvas.getByLabelText(/^Repeat/), { target: { value: 'other' } });
    fireEvent.click(canvas.getByRole('button', { name: 'Save password' }));
  },
};
export const Saving: Story = { tags: ['!dev'], args: { step: 'reset', saving: true } };
