import type { Meta, StoryObj } from '@storybook/react-vite';
import { Badge } from '@/components/atoms/badge';
import { Row } from '@/components/molecules/row';
import { SectionCard } from '@/components/molecules/section-card';
import { PageHeader } from '@/components/organisms/page-header';
import { StatGrid } from '@/components/organisms/stat-grid';
import { deviceFrame } from '@/foundations/desktop-frame';
import { DashboardPage } from '@/components/templates/dashboard-page';

// Only Docs and Playground are listed; the other stories are tested and shown by the Docs page.
const meta = {
  title: 'Templates/DashboardPage',
  component: DashboardPage,
  tags: ['beta'],
  args: {
    header: <PageHeader title="Home" description="What happens today." />,
    stats: (
      <StatGrid
        label="This month"
        items={[
          { value: '$12.4 M', label: 'Income' },
          { value: '38', label: 'Clients' },
          { value: '6', label: 'Projects' },
          { value: '92%', label: 'On time' },
        ]}
      />
    ),
    children: (
      <>
        <SectionCard title="Calls of today" badge={<Badge>2</Badge>}>
          <Row label="10:00">La Espiga</Row>
          <Row label="15:00">El Faro</Row>
        </SectionCard>
        <SectionCard title="Projects">
          <Row label="In review">2</Row>
          <Row label="In progress">4</Row>
        </SectionCard>
      </>
    ),
  },
  argTypes: {
    children: { control: false },
    header: { control: false },
    stats: { control: false },
  },
  decorators: [
    deviceFrame('relative w-full max-w-sm translate-x-0 p-4', { className: 'p-8', height: 'auto' }),
  ],
} satisfies Meta<typeof DashboardPage>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const OneColumn: Story = { tags: ['!dev'], args: { columns: 1 } };
export const PanelsOnly: Story = { tags: ['!dev'], args: { header: undefined, stats: undefined } };
export const Desktop: Story = { tags: ['!dev'], parameters: { desktop: true } };
export const DesktopOneColumn: Story = {
  tags: ['!dev'],
  parameters: { desktop: true },
  args: { columns: 1 },
};
