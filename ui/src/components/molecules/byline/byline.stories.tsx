import type { Meta, StoryObj } from '@storybook/react-vite';
import { Byline } from '@/components/molecules/byline';

// Only Docs and Playground are listed; the other stories are tested and shown by the Docs page.
const meta = {
  title: 'Molecules/Byline',
  component: Byline,
  tags: ['beta'],
  args: { name: 'Ana Torres', meta: 'Editor' },
} satisfies Meta<typeof Byline>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const Linked: Story = {
  tags: ['!dev'],
  args: { href: '#author' },
};
export const NameOnly: Story = {
  tags: ['!dev'],
  args: { meta: undefined },
};
export const Medium: Story = {
  tags: ['!dev'],
  args: { size: 'md' },
};
export const Large: Story = {
  tags: ['!dev'],
  args: { size: 'lg' },
};
export const LinkHover: Story = {
  tags: ['!dev'],
  args: { href: '#author' },
  parameters: { pseudo: { hover: ['a'] } },
};
export const LinkFocus: Story = {
  tags: ['!dev'],
  args: { href: '#author' },
  parameters: { pseudo: { focusVisible: ['a'] } },
};
export const LongText: Story = {
  tags: ['!dev'],
  args: {
    name: 'Ana María Torres de la Hoz',
    meta: 'Backend and application security, updated on May 4',
  },
  decorators: [
    (Story) => (
      <div className="w-60">
        <Story />
      </div>
    ),
  ],
};
