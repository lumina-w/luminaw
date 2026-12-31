import userEvent from '@testing-library/user-event';
import { render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { FaqSection, faqJsonLd } from '@/components/organisms/faq-section';

const items = [
  { id: '1', question: 'How long?', answer: 'Weeks', answerText: 'Weeks' },
  { id: '2', question: 'How much?', answer: 'It is on the page' },
];

describe('FaqSection', () => {
  it('has a heading per question (WCAG 1.3.1)', () => {
    render(<FaqSection title="Questions" items={items} aside="Write to us" />);
    expect(screen.getByRole('heading', { level: 2, name: 'Questions' })).toBeInTheDocument();
    expect(screen.getAllByRole('heading', { level: 3 })).toHaveLength(2);
    expect(screen.getByText('Write to us')).toBeVisible();
  });

  it('says whether each answer is open (WCAG 4.1.2)', async () => {
    render(<FaqSection title="Questions" items={items} />);
    const question = screen.getByRole('button', { name: 'How long?' });
    expect(question).toHaveAttribute('aria-expanded', 'false');
    await userEvent.click(question);
    expect(question).toHaveAttribute('aria-expanded', 'true');
    expect(screen.getByText('Weeks')).toBeVisible();
  });

  it('gives search engines the questions with a plain answer', () => {
    expect(faqJsonLd(items)).toMatchObject({
      '@type': 'FAQPage',
      mainEntity: [{ name: 'How long?', acceptedAnswer: { text: 'Weeks' } }],
    });
  });

  it('takes ref and native attributes', () => {
    const ref = vi.fn();
    const { container } = render(
      <FaqSection title="Questions" items={items} ref={ref} className="extra" data-testid="root" />,
    );
    expect(ref).toHaveBeenCalledWith(container.firstElementChild);
    expect(screen.getByTestId('root')).toHaveClass('extra');
  });
});
