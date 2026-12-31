import type { Meta, StoryObj } from '@storybook/react-vite';
import cover from '@/brands/lumina-w/generated/og-image.png';
import { Figure } from '@/components/molecules/figure';
import { deviceFrame } from '@/foundations/desktop-frame';
import { CaseStudy } from '@/components/organisms/case-study';

const picture = <Figure src={cover} alt="The booking page" ratio="16/9" />;
const brief = [
  { id: 'role', label: 'Role', content: 'Design and development' },
  { id: 'time', label: 'Time', content: 'Six weeks' },
];
const results = [
  { id: 'calls', value: '-80%', label: 'Phone calls' },
  { id: 'missed', value: '3', label: 'Missed bookings a week' },
];

// Only Docs and Playground are listed; the other stories are tested and shown by the Docs page.
const meta = {
  title: 'Organisms/CaseStudy',
  component: CaseStudy,
  tags: ['beta'],
  args: {
    eyebrow: 'Agenda',
    title: 'Bookings with no phone calls',
    summary: 'A clinic went from a notebook to a page that takes its bookings.',
    sections: [
      {
        id: 'challenge',
        label: 'Challenge',
        title: 'Forty calls a day',
        content: <p>Two people answered the phone all morning.</p>,
      },
      {
        id: 'approach',
        label: 'Approach',
        title: 'A page that knows the free hours',
        content: <p>The patient picks an hour and gets a reminder.</p>,
      },
      {
        id: 'result',
        label: 'Result',
        title: 'The phone is quiet',
        content: <p>The team uses the morning to see patients.</p>,
      },
    ],
  },
  decorators: [deviceFrame('w-full max-w-md', { className: 'p-8', height: 'auto' })],
} satisfies Meta<typeof CaseStudy>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const WithBrief: Story = { tags: ['!dev'], args: { brief } };
export const WithResults: Story = { tags: ['!dev'], args: { results, resultsTitle: 'Results' } };
export const WithCover: Story = { tags: ['!dev'], args: { cover: picture } };
export const Desktop: Story = {
  tags: ['!dev'],
  parameters: { desktop: true },
  args: { brief, results, resultsTitle: 'Results', indexLabel: 'In this case' },
};
