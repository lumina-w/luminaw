import type { Meta, StoryObj } from '@storybook/react-vite';
import { SocialLinks } from '@/components/molecules/social-links';

// Only Docs and Playground are listed; the other stories are tested and shown by the Docs page.
const meta = {
  title: 'Molecules/SocialLinks',
  component: SocialLinks,
  tags: ['beta'],
  args: {
    label: 'Our profiles',
    links: [
      { href: '#github', icon: 'logo-github', label: 'GitHub' },
      { href: '#linkedin', icon: 'logo-linkedin', label: 'LinkedIn' },
    ],
  },
} satisfies Meta<typeof SocialLinks>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const Single: Story = {
  tags: ['!dev'],
  args: { links: [{ href: '#github', icon: 'logo-github', label: 'GitHub' }] },
};
export const Hover: Story = {
  tags: ['!dev'],
  parameters: { pseudo: { hover: ['li:first-child a'] } },
};
export const Focus: Story = {
  tags: ['!dev'],
  parameters: { pseudo: { focusVisible: ['li:first-child a'] } },
};
export const Narrow: Story = {
  tags: ['!dev'],
  args: {
    links: [
      { href: '#github', icon: 'logo-github', label: 'GitHub' },
      { href: '#linkedin', icon: 'logo-linkedin', label: 'LinkedIn' },
      { href: '#x', icon: 'logo-x', label: 'X' },
      { href: '#facebook', icon: 'logo-facebook', label: 'Facebook' },
    ],
  },
  decorators: [
    (Story) => (
      <div className="w-40">
        <Story />
      </div>
    ),
  ],
};
