import { render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { ProfilePage } from '@/components/templates/profile-page';

const part = (name: string) => document.querySelector(`[data-part="${name}"]`);

describe('ProfilePage', () => {
  it('puts the side in a complementary region (WCAG 1.3.1)', () => {
    const { rerender } = render(<ProfilePage header="title">body</ProfilePage>);
    expect(screen.queryByRole('complementary')).toBeNull();
    expect(part('layout')?.className).not.toContain('@4xl');
    rerender(
      <ProfilePage header="title" aside="facts">
        body
      </ProfilePage>,
    );
    expect(screen.getByRole('complementary')).toHaveTextContent('facts');
    expect(part('layout')?.className).toContain('@4xl');
  });

  it('keeps the order of the screen (WCAG 1.3.2)', () => {
    const { container } = render(
      <ProfilePage aside=" facts" header="title ">
        body
      </ProfilePage>,
    );
    expect(container).toHaveTextContent('title body facts');
  });

  it('takes ref and native attributes', () => {
    const ref = vi.fn();
    const { container } = render(
      <ProfilePage header="title" children="body" ref={ref} className="extra" data-testid="root" />,
    );
    expect(ref).toHaveBeenCalledWith(container.firstElementChild);
    expect(screen.getByTestId('root')).toHaveClass('extra');
  });
});
