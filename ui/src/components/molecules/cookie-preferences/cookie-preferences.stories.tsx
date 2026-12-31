import type { Meta, StoryObj } from '@storybook/react-vite';
import { CookiePreferences } from '@/components/molecules/cookie-preferences';

// Only Docs and Playground are listed; the other stories are tested and shown by the Docs page.
const meta = {
  title: 'Molecules/CookiePreferences',
  component: CookiePreferences,
  tags: ['beta'],
  args: { label: 'Cookie preferences', onOpen: () => undefined },
} satisfies Meta<typeof CookiePreferences>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const Hover: Story = {
  tags: ['!dev'],
  parameters: { pseudo: { hover: ['button'] } },
};
export const Focus: Story = {
  tags: ['!dev'],
  parameters: { pseudo: { focusVisible: ['button'] } },
};
