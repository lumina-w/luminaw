import type { Meta, StoryObj } from '@storybook/react-vite';
import { fireEvent } from 'storybook/test';
import { moduleSearchExample } from '@/components/organisms/module-search/module-search-example';
import { deviceFrame } from '@/foundations/desktop-frame';
import { ModuleSearch } from '@/components/organisms/module-search';

// Only Docs and Playground are listed; the other stories are tested and shown by the Docs page.
const meta = {
  title: 'Organisms/ModuleSearch',
  component: ModuleSearch,
  tags: ['beta'],
  args: { ...moduleSearchExample, shortcut: false },
  decorators: [deviceFrame('w-full max-w-lg', { className: 'max-w-lg p-8', height: 'auto' })],
} satisfies Meta<typeof ModuleSearch>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const Open: Story = { tags: ['!dev'], args: { inline: true } };
export const Sections: Story = {
  tags: ['!dev'],
  args: { inline: true },
  parameters: { docs: { story: { autoplay: true } } },
  play: ({ canvas }) => {
    fireEvent.change(canvas.getByRole('combobox'), { target: { value: 'sales' } });
  },
};
export const Nothing: Story = {
  tags: ['!dev'],
  args: { inline: true },
  parameters: { docs: { story: { autoplay: true } } },
  play: ({ canvas }) => {
    fireEvent.change(canvas.getByRole('combobox'), { target: { value: 'weather' } });
  },
};
export const WithShortcut: Story = { tags: ['!dev'], args: { inline: true, shortcut: true } };
export const Focus: Story = {
  tags: ['!dev'],
  parameters: { pseudo: { focusVisible: ['button'] } },
};
export const Desktop: Story = {
  tags: ['!dev'],
  parameters: { desktop: true },
  args: { inline: true },
};
