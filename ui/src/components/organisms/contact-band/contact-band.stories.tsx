import { ArrowRight, Calendar } from 'lucide-react';
import { brandIcons } from '@/icons/brand-icons';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { Button } from '@/components/atoms/button';
import { Text } from '@/components/atoms/text/text';
import { Modes } from '@/components/story-kit';
import { ContactBand } from '@/components/organisms/contact-band/contact-band';

const meta = {
  title: 'Organisms/ContactBand',
  tags: ['experimental'],
  component: ContactBand,
} satisfies Meta<typeof ContactBand>;
export default meta;
type Story = StoryObj;

/** The closing call to action of a page. */
export const Default: Story = {
  render: () => (
    <Modes stacked>
      <ContactBand
        eyebrow="Hablemos"
        title="¿Tienes un proyecto en mente?"
        description="Respondemos en un día hábil."
        actions={
          <>
            <Button asChild variant="secondary" icon={brandIcons.whatsapp}>
              <a href="#wa">Escribir por WhatsApp</a>
            </Button>
            <Button asChild icon={Calendar}>
              <a href="#agenda">Agendar una llamada</a>
            </Button>
          </>
        }
        details={<Text tone="secondary">hola@luminaw.co</Text>}
      />
      <ContactBand
        tone="inverse"
        title="Empieza hoy"
        actions={
          <Button asChild icon={ArrowRight}>
            <a href="#start">Crear cuenta</a>
          </Button>
        }
      />
    </Modes>
  ),
};
