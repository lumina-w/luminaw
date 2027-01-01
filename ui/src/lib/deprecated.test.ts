import { afterEach, describe, expect, it, vi } from 'vitest';
import { warnDeprecated } from '@/lib/deprecated';

const removal = { removedIn: '9.0.0', replacement: 'Notice' };

describe('warnDeprecated', () => {
  afterEach(() => {
    vi.unstubAllEnvs();
    vi.restoreAllMocks();
  });

  it('names the replacement and the version, once per name', () => {
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => undefined);
    warnDeprecated('Banner', removal);
    warnDeprecated('Banner', removal);
    expect(warn).toHaveBeenCalledExactlyOnceWith(
      '@luminaw/ui: Banner is deprecated and goes in 9.0.0. Use Notice instead.',
    );
  });

  it('says nothing in production', () => {
    vi.stubEnv('NODE_ENV', 'production');
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => undefined);
    warnDeprecated('Ribbon', removal);
    expect(warn).not.toHaveBeenCalled();
  });
});
