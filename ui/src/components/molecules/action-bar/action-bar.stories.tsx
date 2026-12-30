import { Check, Pencil, Sparkles, Trash2, Upload } from 'lucide-react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { ActionBar } from '@/components/molecules/action-bar/action-bar';
import { Modes } from '@/components/story-kit';

const meta = {
  title: 'Molecules/ActionBar',
  tags: ['experimental'],
  component: ActionBar,
  args: {
    label: 'Acciones de la propuesta',
    moreLabel: 'Más acciones',
    actions: [
      { id: 'approve', label: 'Aprobar', icon: Check },
      { id: 'agent', label: 'Enviar al agente', icon: Sparkles },
      { id: 'edit', label: 'Editar', icon: Pencil },
      { id: 'export', label: 'Exportar', icon: Upload },
      {
        id: 'delete',
        label: 'Eliminar',
        icon: Trash2,
        tone: 'danger',
        disabled: true,
        disabledReason: 'Ya fue enviada',
      },
    ],
  },
} satisfies Meta<typeof ActionBar>;
export default meta;
type Story = StoryObj<typeof meta>;

/** The first three as buttons, the rest in a menu. */
export const Default: Story = {
  render: (args) => (
    <Modes>
      <ActionBar {...args} />
    </Modes>
  ),
};
