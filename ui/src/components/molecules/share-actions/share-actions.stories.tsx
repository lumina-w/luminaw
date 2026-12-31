import type { Meta, StoryObj } from '@storybook/react-vite';
import { ShareActions } from '@/components/molecules/share-actions';

// Only Docs and Playground are listed; the other stories are tested and shown by the Docs page.
const meta = {
  title: 'Molecules/ShareActions',
  component: ShareActions,
  tags: ['beta'],
  args: {
    label: 'Share this article',
    title: 'Secure an API',
    url: 'https://example.com/secure-an-api',
    copyLabel: 'Copy link',
    copiedLabel: 'Link copied',
    targets: [
      { network: 'linkedin', label: 'Share on LinkedIn' },
      { network: 'x', label: 'Share on X' },
    ],
  },
} satisfies Meta<typeof ShareActions>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const NetworksOnly: Story = {
  tags: ['!dev'],
  args: { copyLabel: undefined },
};
export const CopyOnly: Story = {
  tags: ['!dev'],
  args: { targets: [] },
};
export const AllNetworks: Story = {
  tags: ['!dev'],
  args: {
    targets: [
      { network: 'linkedin', label: 'Share on LinkedIn' },
      { network: 'x', label: 'Share on X' },
      { network: 'facebook', label: 'Share on Facebook' },
      { network: 'whatsapp', label: 'Share on WhatsApp' },
      { network: 'email', label: 'Send by email' },
    ],
  },
};
export const Copied: Story = {
  tags: ['!dev'],
  play: async ({ canvas, userEvent }) => {
    Object.defineProperty(navigator, 'clipboard', {
      configurable: true,
      value: { writeText: () => Promise.resolve() },
    });
    await userEvent.click(canvas.getByRole('button', { name: 'Copy link' }));
  },
};
export const Hover: Story = {
  tags: ['!dev'],
  parameters: { pseudo: { hover: ['a:first-child'] } },
};
export const Focus: Story = {
  tags: ['!dev'],
  parameters: { pseudo: { focusVisible: ['a:first-child'] } },
};
export const Narrow: Story = {
  tags: ['!dev'],
  decorators: [
    (Story) => (
      <div className="w-28">
        <Story />
      </div>
    ),
  ],
};
