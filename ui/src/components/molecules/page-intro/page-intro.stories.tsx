import type { Meta, StoryObj } from '@storybook/react-vite';
import { PageIntro } from '@/components/molecules/page-intro';

// Only Docs and Playground are listed; the other stories are tested and shown by the Docs page.
const meta = {
  title: 'Molecules/PageIntro',
  component: PageIntro,
  tags: ['beta'],
  args: {
    eyebrow: 'About',
    title: 'Who we are',
    children: 'A small company that builds software for other companies.',
  },
} satisfies Meta<typeof PageIntro>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const WithoutEyebrow: Story = {
  tags: ['!dev'],
  args: { eyebrow: undefined },
};
export const TitleOnly: Story = {
  tags: ['!dev'],
  args: { eyebrow: undefined, children: undefined },
};
export const Smaller: Story = {
  tags: ['!dev'],
  args: { variant: 'heading-lg' },
};
export const LongText: Story = {
  tags: ['!dev'],
  args: { title: 'The terms of our services' },
  decorators: [
    (Story) => (
      <div className="w-60">
        <Story />
      </div>
    ),
  ],
};
