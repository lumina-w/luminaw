import type { Meta, StoryObj } from '@storybook/react-vite';
import cover from '@/brands/lumina-w/generated/og-image.png';
import { Heading } from '@/components/atoms/heading';
import { Text } from '@/components/atoms/text';
import { Card } from '@/components/molecules/card';
import { Figure } from '@/components/molecules/figure';

const content = (
  <>
    <Heading level={3}>Web design</Heading>
    <Text tone="secondary">A site that loads fast and is easy to change.</Text>
  </>
);
const picture = <Figure alt="Lúmina W" ratio="og" src={cover} />;

// Only Docs and Playground are listed; the other stories are tested and shown by the Docs page.
const meta = {
  title: 'Molecules/Card',
  component: Card,
  tags: ['beta'],
  args: { children: content },
  argTypes: { children: { control: false }, media: { control: false } },
  decorators: [
    (Story) => (
      <div className="w-72 max-w-full">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof Card>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const Flat: Story = {
  tags: ['!dev'],
  args: { variant: 'flat' },
};
export const MediaEdge: Story = {
  tags: ['!dev'],
  args: { media: picture },
};
export const MediaInset: Story = {
  tags: ['!dev'],
  args: { media: picture, mediaPlacement: 'inset' },
};
export const Spacious: Story = {
  tags: ['!dev'],
  args: { padding: 'spacious' },
};
export const AsSection: Story = {
  tags: ['!dev'],
  args: { asChild: true, children: <section aria-label="Plan">{content}</section> },
};
export const LongText: Story = {
  tags: ['!dev'],
  args: {
    children: (
      <>
        <Heading level={3}>A studio that turns the work of a small team into software</Heading>
        <Text tone="secondary">
          Design, code and support from the same people, from the first sketch to the last fix.
        </Text>
      </>
    ),
  },
};
