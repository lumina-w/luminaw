import { Plus, RefreshCw } from 'lucide-react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { Button } from '@/components/atoms/button';
import { Skeleton } from '@/components/atoms/skeleton/skeleton';
import { DataState } from '@/components/molecules/data-state/data-state';
import { Row } from '@/components/molecules/row/row';
import { Modes } from '@/components/story-kit';

const messages = {
  loadingLabel: 'Cargando prospectos',
  error: {
    title: 'No se pudieron cargar los prospectos',
    description: 'Revisa la conexión e inténtalo de nuevo.',
    action: (
      <Button variant="secondary" size="sm" icon={RefreshCw}>
        Reintentar
      </Button>
    ),
  },
  empty: {
    title: 'Aún no hay prospectos',
    description: 'Crea el primero o impórtalos.',
    action: <Button icon={Plus}>Crear prospecto</Button>,
  },
};

const meta = {
  title: 'Molecules/DataState',
  tags: ['experimental'],
  component: DataState,
  args: { status: 'loading', ...messages },
} satisfies Meta<typeof DataState>;
export default meta;
type Story = StoryObj<typeof meta>;

/** Each state of the same list. */
export const States: Story = {
  render: () => (
    <Modes>
      <DataState status="loading" {...messages} />
      <DataState status="loading" {...messages} loading={<Skeleton lines={3} />} />
      <DataState status="error" {...messages} />
      <DataState status="empty" {...messages} />
      <DataState status="ready" {...messages}>
        <Row label="Creador A">En conversación</Row>
      </DataState>
    </Modes>
  ),
};
