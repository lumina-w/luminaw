import type { Meta, StoryObj } from '@storybook/react-vite';
import cover from '@/brands/lumina-w/generated/og-image.png';
import { ProductCard } from '@/components/molecules/product-card';

// Only Docs and Playground are listed; the other stories are tested and shown by the Docs page.
const meta = {
  title: 'Molecules/ProductCard',
  component: ProductCard,
  tags: ['beta'],
  args: {
    status: 'live',
    statusLabel: 'Available',
    title: 'Agenda',
    tagline: 'Bookings for small teams',
    description: 'People book online and the team sees its day.',
    featuresLabel: 'What it does',
    features: ['Takes bookings at any hour', 'Reminds each person'],
    action: { href: '#agenda', label: 'See Agenda' },
    note: 'No card needed.',
  },
  decorators: [
    (Story) => (
      <div className="w-96 max-w-full">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof ProductCard>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const Soon: Story = {
  tags: ['!dev'],
  args: {
    status: 'soon',
    statusLabel: 'Coming soon',
    action: { href: '#list', label: 'Join the list' },
    note: 'Planned for next year.',
  },
};
export const WithImage: Story = {
  tags: ['!dev'],
  args: { image: { src: cover, alt: 'Lúmina W' } },
};
export const WithChips: Story = {
  tags: ['!dev'],
  args: {
    chips: [
      { value: 'web', label: 'Web' },
      { value: 'cloud', label: 'Cloud' },
    ],
  },
};
export const LongText: Story = {
  tags: ['!dev'],
  args: {
    title: 'Agenda for clinics and studios',
    tagline: 'Bookings, reminders and payments for small teams that work by appointment',
  },
};
