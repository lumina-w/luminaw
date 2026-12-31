import type { Meta, StoryObj } from '@storybook/react-vite';
import { ArrowUp } from 'lucide-react';
import { FloatingButton } from '@/components/atoms/floating-button';
import { FloatingActions } from '@/components/molecules/floating-actions';

// Only Docs and Playground are listed; the other stories are tested and shown by the Docs page.
const meta = {
  title: 'Molecules/FloatingActions',
  component: FloatingActions,
  tags: ['beta'],
  args: {
    className: 'static',
    label: 'Quick actions',
    children: [
      <FloatingButton
        key="Back to top"
        aria-label="Back to top"
        href="#back"
        icon={ArrowUp}
        target="_self"
        variant="secondary"
      />,
      <FloatingButton
        key="Chat on WhatsApp"
        aria-label="Chat on WhatsApp"
        href="#chat"
        icon="logo-whatsapp"
        target="_self"
      />,
    ],
  },
} satisfies Meta<typeof FloatingActions>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const Single: Story = {
  tags: ['!dev'],
  args: {
    children: (
      <FloatingButton
        key="Chat on WhatsApp"
        aria-label="Chat on WhatsApp"
        href="#chat"
        icon="logo-whatsapp"
        target="_self"
      />
    ),
  },
};
export const Focus: Story = {
  tags: ['!dev'],
  parameters: { pseudo: { focusVisible: ['a:first-child'] } },
};
export const Corner: Story = {
  tags: ['!dev'],
  args: { className: undefined },
  decorators: [
    (Story) => (
      <div className="relative h-60 w-60 border border-border [transform:translateZ(0)]">
        <Story />
      </div>
    ),
  ],
};
