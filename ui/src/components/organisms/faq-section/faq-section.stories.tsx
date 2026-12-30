import { Mail } from 'lucide-react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { Button } from '@/components/atoms/button';
import { Text } from '@/components/atoms/text/text';
import { Modes } from '@/components/story-kit';
import { FaqSection } from '@/components/organisms/faq-section/faq-section';

const meta = {
  title: 'Organisms/FaqSection',
  tags: ['experimental'],
  component: FaqSection,
} satisfies Meta<typeof FaqSection>;
export default meta;
type Story = StoryObj;

/** Frequent questions, with a contact aside. */
export const Default: Story = {
  render: () => (
    <Modes stacked>
      <FaqSection
        eyebrow="Preguntas"
        title="Preguntas frecuentes"
        items={[
          {
            id: '1',
            question: '¿Cuánto tarda un MVP?',
            answer: 'Entre cuatro y ocho semanas.',
            answerText: 'Entre cuatro y ocho semanas.',
          },
          {
            id: '2',
            question: '¿Firmas acuerdo de confidencialidad?',
            answer: 'Sí, antes de ver el código.',
          },
          { id: '3', question: '¿Facturas en pesos?', answer: 'Sí, en COP o USD.' },
        ]}
        aside={
          <div style={{ display: 'grid', gap: 'var(--w-gap-md)', justifyItems: 'start' }}>
            <Text variant="heading-sm">¿Otra pregunta?</Text>
            <Button asChild variant="secondary" icon={Mail}>
              <a href="#contact">Escribirnos</a>
            </Button>
          </div>
        }
      />
    </Modes>
  ),
};
