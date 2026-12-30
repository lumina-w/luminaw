import type { Meta, StoryObj } from '@storybook/react-vite';
import { ArrowUp } from 'lucide-react';
import { FloatingButton } from '@/components/atoms/floating-button';

// Only Docs and Playground are listed; the other stories are tested and shown by the Docs page.
const meta = {
  title: 'Atoms/FloatingButton',
  component: FloatingButton,
  tags: ['beta'],
  args: {
    'aria-label': 'Chat on WhatsApp',
    href: '#contact',
    icon: 'logo-whatsapp',
    target: '_blank',
  },
} satisfies Meta<typeof FloatingButton>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const Secondary: Story = {
  tags: ['!dev'],
  args: {
    'aria-label': 'Back to top',
    href: '#top',
    icon: ArrowUp,
    target: '_self',
    variant: 'secondary',
  },
};
export const Hover: Story = {
  tags: ['!dev'],
  parameters: { pseudo: { hover: ['a'] } },
};
export const SecondaryHover: Story = {
  tags: ['!dev'],
  args: {
    'aria-label': 'Back to top',
    href: '#top',
    icon: ArrowUp,
    target: '_self',
    variant: 'secondary',
  },
  parameters: { pseudo: { hover: ['a'] } },
};
export const Focus: Story = {
  tags: ['!dev'],
  parameters: { pseudo: { focusVisible: ['a'] } },
};
