import type { Meta, StoryObj } from '@storybook/react-vite';
import { Modes } from '@/components/story-kit';
import { Row } from '@/components/molecules/row/row';

const meta = { title: 'Molecules/Row', tags: ['experimental'], component: Row } satisfies Meta<
  typeof Row
>;
export default meta;
type Story = StoryObj;
export const Default: Story = {
  render: () => (
    <Modes>
      <Row label="Status">Published</Row>
    </Modes>
  ),
};
