import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { SectionCard } from '@/.';

describe('StatGrid and SectionCard', () => {
  it('titles a section and shows its optional parts', () => {
    const { container } = render(
      <SectionCard
        title="Hoy"
        badge={<span>2</span>}
        description="Pendientes"
        actions={<span>a</span>}
      >
        cuerpo
      </SectionCard>,
    );
    expect(screen.getByRole('heading', { level: 2, name: 'Hoy' })).toBeInTheDocument();
    expect(container.querySelector('[data-section-actions]')).not.toBeNull();
    expect(screen.getByText('Pendientes')).toBeInTheDocument();
  });
});
