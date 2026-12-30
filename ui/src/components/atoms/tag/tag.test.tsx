import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import { Tag } from '@/components/atoms/tag';
import { modes, pairContrast } from '@/tokens/contrast';

describe('Tag', () => {
  it('is a link named by its topic (WCAG 2.4.4, 4.1.2)', () => {
    render(<Tag href="/tags/web">Web</Tag>);
    const tag = screen.getByRole('link', { name: 'Web' });
    expect(tag).toHaveAttribute('href', '/tags/web');
    expect(tag).not.toHaveAttribute('aria-current');
  });

  it('says which topic is on display, not only with its fill (WCAG 1.4.1)', () => {
    render(
      <Tag current href="/tags/ai">
        AI
      </Tag>,
    );
    expect(screen.getByRole('link', { name: 'AI' })).toHaveAttribute('aria-current', 'page');
  });

  it('takes the focus with its outline and a 24 px target (WCAG 2.1.1, 2.4.7, 2.5.8)', async () => {
    render(<Tag href="/tags/web">Web</Tag>);
    await userEvent.tab();
    const tag = screen.getByRole('link');
    expect(tag).toHaveFocus();
    expect(tag).toHaveClass('before:h-6');
    expect(tag.className).not.toMatch(/outline-none|outline-0/);
  });

  it('keeps its text at 4.5:1 on the page and on a card (WCAG 1.4.3)', () => {
    for (const mode of modes)
      for (const background of ['bg-canvas', 'bg-surface'] as const)
        for (const foreground of ['text-link', 'text-secondary'] as const)
          expect(
            pairContrast({ foreground, background }, mode),
            `${foreground} on ${background} in ${mode}`,
          ).toBeGreaterThanOrEqual(4.5);
  });

  it('keeps its text at 4.5:1 while it is filled', () => {
    for (const mode of modes)
      for (const background of ['action-primary', 'action-primary-hover'] as const)
        for (const foreground of ['text-on-action'] as const)
          expect(
            pairContrast({ foreground, background }, mode),
            `${foreground} on ${background} in ${mode}`,
          ).toBeGreaterThanOrEqual(4.5);
  });
});
