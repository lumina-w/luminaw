import { describe, expect, it } from 'vitest';
import { isEmail } from '@/lib/auth';

describe('isEmail', () => {
  it('accepts one @ and a dotted domain, trimmed', () => {
    expect(isEmail(' ana@example.com ')).toBe(true);
    expect(isEmail('ana.r@mail.example.co')).toBe(true);
  });

  it('rejects missing parts, extra @ and whitespace', () => {
    for (const value of [
      '',
      'ana',
      'ana@',
      '@example.com',
      'ana@example',
      'ana@.com',
      'ana@example.',
      'a@b@c.com',
      'an a@example.com',
    ]) {
      expect(isEmail(value)).toBe(false);
    }
  });

  it('answers a long crafted input at once', () => {
    const crafted = `!@!.${'!.'.repeat(50_000)}`;
    const start = performance.now();
    isEmail(`${crafted} @`);
    expect(performance.now() - start).toBeLessThan(50);
  });
});
