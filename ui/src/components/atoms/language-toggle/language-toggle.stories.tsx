import type { Meta, StoryObj } from '@storybook/react-vite';
import { LanguageToggle } from '@/components/atoms/language-toggle';

// Only Docs and Playground are listed; the other stories are tested and shown by the Docs page.
const meta = {
  title: 'Atoms/LanguageToggle',
  component: LanguageToggle,
  tags: ['beta'],
  args: { code: 'ES', href: '#es', lang: 'es', language: 'Español' },
} satisfies Meta<typeof LanguageToggle>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const AsButton: Story = {
  tags: ['!dev'],
  render: () => <LanguageToggle code="ES" lang="es" language="Español" />,
};
export const Hover: Story = {
  tags: ['!dev'],
  parameters: { pseudo: { hover: ['a'] } },
};
export const Focus: Story = {
  tags: ['!dev'],
  parameters: { pseudo: { focusVisible: ['a'] } },
};
