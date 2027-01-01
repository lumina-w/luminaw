import type { Meta, StoryObj } from '@storybook/react-vite';
import { Avatar } from '@/components/atoms/avatar';
import { Row } from '@/components/molecules/row';
import { SectionCard } from '@/components/molecules/section-card';
import { PageHeader } from '@/components/organisms/page-header';
import { StatGrid } from '@/components/organisms/stat-grid';
import { deviceFrame } from '@/foundations/desktop-frame';
import { ProfilePage } from '@/components/templates/profile-page';

const aside = (
  <SectionCard title="About">
    <Row label="City">Medellín</Row>
    <Row label="Writes since">2024</Row>
  </SectionCard>
);

// Only Docs and Playground are listed; the other stories are tested and shown by the Docs page.
const meta = {
  title: 'Templates/ProfilePage',
  component: ProfilePage,
  tags: ['beta'],
  args: {
    header: (
      <PageHeader
        size="lg"
        media={<Avatar name="Ana Torres" size="xl" />}
        title="Ana Torres"
        description="Backend and security."
        stats={
          <StatGrid
            framed={false}
            items={[
              { value: '24', label: 'Articles' },
              { value: '3', label: 'Series' },
            ]}
          />
        }
      />
    ),
    children: (
      <SectionCard title="Articles">
        <Row label="Security">How to check who can use an API</Row>
        <Row label="Backend">Queues that lose no message</Row>
      </SectionCard>
    ),
  },
  argTypes: {
    aside: { control: false },
    children: { control: false },
    header: { control: false },
  },
  decorators: [
    deviceFrame('relative w-full max-w-sm translate-x-0 p-4', { className: 'p-8', height: 'auto' }),
  ],
} satisfies Meta<typeof ProfilePage>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const WithAside: Story = { tags: ['!dev'], args: { aside } };
export const Desktop: Story = { tags: ['!dev'], parameters: { desktop: true }, args: { aside } };
export const DesktopAlone: Story = { tags: ['!dev'], parameters: { desktop: true } };
