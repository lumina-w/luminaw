import type { Meta, StoryObj } from '@storybook/react-vite';
import { CookieConsent } from '@/components/molecules/cookie-consent';

// Only Docs and Playground are listed; the other stories are tested and shown by the Docs page.
const meta = {
  title: 'Molecules/CookieConsent',
  component: CookieConsent,
  tags: ['beta'],
  args: {
    label: 'Cookies',
    acceptLabel: 'Accept',
    rejectLabel: 'Reject',
    children: 'We use cookies to count visits.',
    onAccept: () => undefined,
    onReject: () => undefined,
  },
  decorators: [
    (Story) => (
      <div className="w-full">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof CookieConsent>;

export default meta;
type Story = StoryObj<typeof CookieConsent>;

export const Playground: Story = {};

export const WithPreferences: Story = {
  tags: ['!dev'],
  args: { preferencesLabel: 'Cookie preferences', onPreferences: () => undefined },
};
export const Focus: Story = {
  tags: ['!dev'],
  parameters: { pseudo: { focusVisible: ['button'] } },
};
export const Narrow: Story = {
  tags: ['!dev'],
  args: { preferencesLabel: 'Cookie preferences', onPreferences: () => undefined },
  decorators: [
    (Story) => (
      <div className="w-72 max-w-full">
        <Story />
      </div>
    ),
  ],
};
