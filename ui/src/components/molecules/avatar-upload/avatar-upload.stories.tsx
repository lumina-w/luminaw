import type { Meta, StoryObj } from '@storybook/react-vite';
import photo from '@/brands/wavival/generated/apple-touch-icon.png';
import { AvatarUpload } from '@/components/molecules/avatar-upload';

// Only Docs and Playground are listed; the other stories are tested and shown by the Docs page.
const meta = {
  title: 'Molecules/AvatarUpload',
  component: AvatarUpload,
  tags: ['beta'],
  args: {
    name: 'Ana Torres',
    uploadLabel: 'Change the photo',
    onFiles: () => undefined,
  },
} satisfies Meta<typeof AvatarUpload>;

export default meta;
type Story = StoryObj<typeof AvatarUpload>;

export const Playground: Story = {};

export const Photo: Story = {
  tags: ['!dev'],
  args: { src: photo },
};
export const Large: Story = {
  tags: ['!dev'],
  args: { size: 'lg' },
};
export const Hover: Story = {
  tags: ['!dev'],
  parameters: { pseudo: { hover: ['button'] } },
};
export const Focus: Story = {
  tags: ['!dev'],
  parameters: { pseudo: { focusVisible: ['button'] } },
};
export const Busy: Story = {
  tags: ['!dev'],
  args: { busy: true, busyReason: 'Uploading the photo' },
  play: async ({ canvas, userEvent }) => {
    await userEvent.hover(canvas.getByRole('button'));
  },
};
