import type { Meta, StoryObj } from '@storybook/react-vite';

import { deviceFrame } from '@/foundations/desktop-frame';
import { Newsletter } from '@/components/organisms/newsletter';

// Only Docs and Playground are listed; the other stories are tested and shown by the Docs page.
const meta = {
  title: 'Organisms/Newsletter',
  component: Newsletter,
  tags: ['beta'],
  args: {
    labels: {
      title: 'One letter a month',
      description: 'What we learnt and what went wrong.',
      email: 'Email',
      placeholder: 'you@company.com',
      submit: 'Subscribe',
      pending: 'Subscribing',
      success: 'Check your inbox to confirm.',
      invalidEmail: 'Write an email such as you@company.com.',
    },
    onSubmit: () => undefined,
  },
  decorators: [deviceFrame('w-full max-w-sm', { className: 'p-8', height: 'auto' })],
} satisfies Meta<typeof Newsletter>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const WithNote: Story = { tags: ['!dev'], args: { note: 'We only use it for the letter.' } };
export const Invalid: Story = {
  tags: ['!dev'],
  parameters: { docs: { story: { autoplay: true } } },
  // A click with no focus, so the page does not jump to it.
  play: ({ canvas }) => canvas.getByRole('button', { name: 'Subscribe' }).click(),
};
export const Pending: Story = { tags: ['!dev'], args: { status: 'pending' } };
export const Success: Story = { tags: ['!dev'], args: { status: 'success' } };
export const Failed: Story = {
  tags: ['!dev'],
  args: { status: 'error', error: 'We could not subscribe you. Try again in a minute.' },
};
export const Desktop: Story = { tags: ['!dev'], parameters: { desktop: true } };
