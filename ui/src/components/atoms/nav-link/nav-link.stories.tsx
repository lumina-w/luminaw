import type { Meta, StoryObj } from '@storybook/react-vite';
import { Badge } from '@/components/atoms/badge';
import { NavLink } from '@/components/atoms/nav-link';

// Only Docs and Playground are listed; the other stories are tested and shown by the Docs page.
const meta = {
  title: 'Atoms/NavLink',
  component: NavLink,
  tags: ['beta'],
  args: { children: 'Services', href: '#services' },
} satisfies Meta<typeof NavLink>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const Pill: Story = {
  tags: ['!dev'],
  args: { variant: 'pill' },
};
export const Current: Story = {
  tags: ['!dev'],
  args: { current: true },
};
export const PillCurrent: Story = {
  tags: ['!dev'],
  args: { current: true, variant: 'pill' },
};
export const External: Story = {
  tags: ['!dev'],
  args: { external: true, href: 'https://example.com' },
};
export const WithBadge: Story = {
  tags: ['!dev'],
  args: { badge: <Badge variant="subtle">Beta</Badge>, variant: 'pill' },
};
export const Hover: Story = {
  tags: ['!dev'],
  parameters: { pseudo: { hover: ['a'] } },
};
export const PillHover: Story = {
  tags: ['!dev'],
  args: { variant: 'pill' },
  parameters: { pseudo: { hover: ['a'] } },
};
export const Focus: Story = {
  tags: ['!dev'],
  parameters: { pseudo: { focusVisible: ['a'] } },
};
export const Disabled: Story = {
  tags: ['!dev'],
  args: { disabled: true, disabledReason: 'Opens in March', variant: 'pill' },
};
