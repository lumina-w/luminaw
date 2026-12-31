import type { Meta, StoryObj } from '@storybook/react-vite';
import { FileUpload } from '@/components/molecules/file-upload';

// Only Docs and Playground are listed; the other stories are tested and shown by the Docs page.
const meta = {
  title: 'Molecules/FileUpload',
  component: FileUpload,
  tags: ['beta'],
  args: {
    label: 'Choose a file',
    helper: 'PDF, up to 10 MB',
    accept: '.pdf',
    onFiles: () => undefined,
  },
} satisfies Meta<typeof FileUpload>;

export default meta;
type Story = StoryObj<typeof FileUpload>;

export const Playground: Story = {};

export const NoHelper: Story = {
  tags: ['!dev'],
  args: { helper: undefined },
};
export const Invalid: Story = {
  tags: ['!dev'],
  args: { error: 'This file is larger than 10 MB' },
};
export const Hover: Story = {
  tags: ['!dev'],
  parameters: { pseudo: { hover: ['button'] } },
};
export const Focus: Story = {
  tags: ['!dev'],
  parameters: { pseudo: { focusVisible: ['button'] } },
};
export const Loading: Story = {
  tags: ['!dev'],
  args: { loading: true, loadingReason: 'Uploading the file' },
};
export const Disabled: Story = {
  tags: ['!dev'],
  args: { disabled: true, disabledReason: 'Save the contract first' },
  play: async ({ canvas, userEvent }) => {
    await userEvent.hover(canvas.getByRole('button'));
  },
};
export const LongText: Story = {
  tags: ['!dev'],
  args: {
    label: 'Choose the contract',
    helper: 'PDF with the signature of both parties, up to 10 MB and fifty pages',
  },
  decorators: [
    (Story) => (
      <div className="w-72 max-w-full">
        <Story />
      </div>
    ),
  ],
};
