import type { Meta, StoryObj } from '@storybook/react-vite';
import { authCopy } from '@/components/auth-example';
import { SocialSignIn } from '@/components/organisms/social-sign-in';

const copy = authCopy.en;

// Only Docs and Playground are listed; the other stories are tested and shown by the Docs page.
const meta = {
  title: 'Organisms/SocialSignIn',
  component: SocialSignIn,
  tags: ['beta'],
  args: {
    labels: copy.social,
    providers: ['google', 'github', 'linkedin'],
    onProvider: () => undefined,
  },
  decorators: [
    (Story) => (
      <div className="w-full max-w-lg">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof SocialSignIn>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const One: Story = { tags: ['!dev'], args: { providers: ['google'] } };
export const Two: Story = { tags: ['!dev'], args: { providers: ['google', 'github'] } };
export const Hover: Story = {
  tags: ['!dev'],
  parameters: { pseudo: { hover: ['button:first-child'] } },
};
export const Focus: Story = {
  tags: ['!dev'],
  parameters: { pseudo: { focusVisible: ['button:first-child'] } },
};
export const Busy: Story = { tags: ['!dev'], args: { busy: 'Signing in' } };
