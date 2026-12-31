import type { Meta, StoryObj } from '@storybook/react-vite';
import { Calendar } from 'lucide-react';
import { Button } from '@/components/atoms/button';
import { SectionCard } from '@/components/molecules/section-card';
import { deviceFrame } from '@/foundations/desktop-frame';
import { FaqSection } from '@/components/organisms/faq-section';

const aside = (
  <SectionCard title="Is it not here?">
    <Button asChild icon={Calendar}>
      <a href="#call">Book a call</a>
    </Button>
  </SectionCard>
);

// Only Docs and Playground are listed; the other stories are tested and shown by the Docs page.
const meta = {
  title: 'Organisms/FaqSection',
  component: FaqSection,
  tags: ['beta'],
  args: {
    title: 'Questions',
    items: [
      {
        id: 'time',
        question: 'How long does it take?',
        answer: 'Six weeks on average.',
        answerText: 'Six weeks on average.',
      },
      { id: 'pay', question: 'How do I pay?', answer: 'In two parts, by transfer.' },
      {
        id: 'after',
        question: 'What happens after the launch?',
        answer: 'A person answers you for as long as you need.',
      },
    ],
  },
  decorators: [deviceFrame('w-full max-w-md', { className: 'p-8', height: 'auto' })],
} satisfies Meta<typeof FaqSection>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const WithHeader: Story = {
  tags: ['!dev'],
  args: { eyebrow: 'Before you decide', index: 5, intro: 'What people ask us most.' },
};
export const WithAside: Story = { tags: ['!dev'], args: { aside } };
export const Open: Story = { tags: ['!dev'], args: { defaultValue: 'time' } };
export const Desktop: Story = { tags: ['!dev'], parameters: { desktop: true }, args: { aside } };
