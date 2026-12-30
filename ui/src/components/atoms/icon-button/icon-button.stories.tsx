import type { Meta, StoryObj } from '@storybook/react-vite';
import { Calendar, ExternalLink, Eye, EyeOff, Trash2, Users, X } from 'lucide-react';
import { IconButton } from '@/components/atoms/icon-button';

// Only Docs and Playground are listed; the other stories are tested and shown by the Docs page.
const meta = {
  title: 'Atoms/IconButton',
  component: IconButton,
  tags: ['beta'],
  args: { icon: X, 'aria-label': 'Close' },
  argTypes: { icon: { control: false }, pressedIcon: { control: false } },
} satisfies Meta<typeof IconButton>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const Secondary: Story = {
  tags: ['!dev'],
  args: { variant: 'secondary', icon: Calendar, 'aria-label': 'Open the calendar' },
};
export const Danger: Story = {
  tags: ['!dev'],
  args: { variant: 'danger', icon: Trash2, 'aria-label': 'Delete the file' },
};
export const DangerHover: Story = {
  tags: ['!dev'],
  args: { ...Danger.args },
  parameters: { pseudo: { hover: ['button'] } },
};
export const Field: Story = {
  tags: ['!dev'],
  args: { variant: 'field', icon: Eye, pressedIcon: EyeOff, 'aria-label': 'Show password' },
};
export const Count: Story = {
  tags: ['!dev'],
  args: { variant: 'secondary', icon: Users, 'aria-label': 'Members', count: 12 },
};
export const AsLink: Story = {
  tags: ['!dev'],
  render: () => (
    <IconButton asChild icon={ExternalLink} variant="secondary">
      <a href="https://example.com" rel="noopener noreferrer" target="_blank">
        Company site
      </a>
    </IconButton>
  ),
};

export const Circle: Story = {
  tags: ['!dev'],
  args: { ...Secondary.args, shape: 'circle' },
};

export const Hover: Story = { tags: ['!dev'], parameters: { pseudo: { hover: ['button'] } } };
export const Focus: Story = {
  tags: ['!dev'],
  parameters: { pseudo: { focusVisible: ['button'] } },
};
export const Active: Story = { tags: ['!dev'], parameters: { pseudo: { active: ['button'] } } };
export const Pressed: Story = {
  tags: ['!dev'],
  args: { icon: Eye, pressedIcon: EyeOff, 'aria-label': 'Show password', pressed: true },
};
export const SecondaryPressed: Story = {
  tags: ['!dev'],
  args: { ...Secondary.args, pressed: true },
};
export const FieldPressed: Story = { tags: ['!dev'], args: { ...Field.args, pressed: true } };
export const Disabled: Story = {
  tags: ['!dev'],
  args: { disabled: true, disabledReason: 'Nothing to close yet' },
};
export const Loading: Story = {
  tags: ['!dev'],
  args: { loading: true, loadingReason: 'Closing the session' },
};
