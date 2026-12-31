import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { ProjectCard, type ProjectCardProps } from '@/components/molecules/project-card';

const base: ProjectCardProps = {
  brief: [{ id: 'problem', label: 'Problem', content: 'Bookings by phone.' }],
  href: '/agenda',
  index: 1,
  linkLabel: 'See the Agenda case',
  stack: 'React',
  status: 'Live',
  title: 'Agenda',
};

describe('ProjectCard', () => {
  it('is an article with a heading and a link that names the project (WCAG 1.3.1, 2.4.4)', () => {
    const { container } = render(<ProjectCard {...base} className="mt-2" />);
    expect(screen.getByRole('article')).toHaveClass('mt-2', 'p-7');
    expect(screen.getByRole('heading', { level: 2, name: 'Agenda' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'See the Agenda case' })).toHaveAttribute(
      'href',
      '/agenda',
    );
    expect(screen.getByText('Live')).toBeInTheDocument();
    expect(screen.getByText('Bookings by phone.').tagName).toBe('DD');
    expect(container.querySelector('[data-card-media]')).toBeNull();
  });

  it('says that it is featured in words (WCAG 1.4.1)', () => {
    const { rerender } = render(<ProjectCard {...base} featured featuredLabel="Featured" />);
    expect(screen.getByText('Featured')).toBeInTheDocument();
    expect(screen.getByRole('article')).toHaveAttribute('data-project-card', 'featured');
    rerender(<ProjectCard {...base} featuredLabel="Featured" />);
    expect(screen.queryByText('Featured')).toBeNull();
  });

  it('puts the image beside the text when it is wide', () => {
    const { container } = render(
      <ProjectCard {...base} headingLevel={3} image={{ alt: 'Agenda', src: '/agenda.png' }} wide />,
    );
    expect(screen.getByRole('img', { name: 'Agenda' })).toBeInTheDocument();
    expect(screen.getByRole('article')).toHaveClass('xl:col-span-2');
    expect(container.querySelector('[data-card-media]')).toHaveClass('xl:basis-[56%]');
    expect(screen.getByRole('heading', { level: 3 })).toBeInTheDocument();
  });
});
