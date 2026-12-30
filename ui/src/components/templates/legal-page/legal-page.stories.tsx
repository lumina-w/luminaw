import type { Meta, StoryObj } from '@storybook/react-vite';
import { Heading } from '@/components/atoms/heading';
import { Text } from '@/components/atoms/text';
import { Link } from '@/components/atoms/link';
import { PageHeader } from '@/components/organisms/page-header/page-header';
import { Modes } from '@/components/story-kit';
import { LegalPage } from '@/components/templates/legal-page/legal-page';

const meta = {
  title: 'Templates/LegalPage',
  tags: ['experimental'],
  component: LegalPage,
  parameters: { layout: 'fullscreen' },
  args: { header: null, children: null },
} satisfies Meta<typeof LegalPage>;
export default meta;
type Story = StoryObj<typeof meta>;

/** A header with the update date and one reading column. */
export const Default: Story = {
  render: () => (
    <Modes stacked>
      <LegalPage
        header={
          <PageHeader
            title="Política de privacidad"
            meta={
              <Text variant="caption" tone="secondary">
                Actualizada el 9 de diciembre de 2026
              </Text>
            }
          />
        }
        footer={<Link href="#contact">Escribir con dudas</Link>}
      >
        <div className="grid gap-4">
          <Heading level={2} variant="heading-sm">
            Qué datos guardamos
          </Heading>
          <Text>Solo el correo y el nombre que escribes al crear tu cuenta.</Text>
        </div>
      </LegalPage>
    </Modes>
  ),
};
