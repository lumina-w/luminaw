import type { Meta, StoryObj } from '@storybook/react-vite';
import { authCopy, exampleQrCode, exampleSecret } from '@/components/auth-example';
import { TwoFactorSetup } from '@/components/organisms/two-factor-setup';

const copy = authCopy.en;

// Only Docs and Playground are listed; the other stories are tested and shown by the Docs page.
const meta = {
  title: 'Organisms/TwoFactorSetup',
  component: TwoFactorSetup,
  tags: ['beta'],
  args: {
    labels: copy.twoFactorSetup,
    qrCode: exampleQrCode,
    secret: exampleSecret,
    onSubmit: () => undefined,
  },
  decorators: [
    (Story) => (
      <div className="w-full max-w-lg">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof TwoFactorSetup>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const Focus: Story = {
  tags: ['!dev'],
  parameters: { pseudo: { focusVisible: ['[data-button="ghost"]'] } },
};
export const Copied: Story = {
  tags: ['!dev'],
  args: { labels: { ...copy.twoFactorSetup, copySecret: copy.twoFactorSetup.copied } },
};
export const Pending: Story = { tags: ['!dev'], args: { pending: true } };
export const LongKey: Story = {
  tags: ['!dev'],
  args: { secret: 'JBSWY3DPEHPK3PXPJBSWY3DPEHPK3PXPJBSWY3DPEHPK3PXP' },
};
