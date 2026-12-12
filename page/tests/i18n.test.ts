import { describe, expect, it } from 'vitest';
import { en } from '@/i18n/en';
import { es } from '@/i18n/es';
import {
  alternatePath,
  anchorId,
  anchorSlugs,
  getLang,
  localizePath,
} from '@/i18n/utils';

function keyPaths(value: unknown, prefix = ''): string[] {
  if (value === null || typeof value !== 'object') return [prefix];
  if (Array.isArray(value)) return [prefix];
  return Object.entries(value).flatMap(([key, child]) =>
    keyPaths(child, prefix ? `${prefix}.${key}` : key)
  );
}

describe('dictionaries', () => {
  it('have the same keys in both languages', () => {
    expect(keyPaths(en).sort()).toEqual(keyPaths(es).sort());
  });

  it('never use an em-dash in user-facing copy', () => {
    for (const dictionary of [es, en]) {
      expect(JSON.stringify(dictionary)).not.toContain(
        String.fromCharCode(0x2014)
      );
    }
  });
});

describe('getLang', () => {
  it('falls back to Spanish for unknown or missing locales', () => {
    expect(getLang(undefined)).toBe('es');
    expect(getLang('fr')).toBe('es');
    expect(getLang('en')).toBe('en');
  });
});

describe('anchors', () => {
  it('slug every section in both languages', () => {
    expect(Object.keys(anchorSlugs.en).sort()).toEqual(
      Object.keys(anchorSlugs.es).sort()
    );
    expect(anchorId('process', 'es')).toBe('proceso');
    expect(anchorId('process', 'en')).toBe('process');
  });
});

describe('localizePath', () => {
  it.each([
    ['/#process', 'es', '/#proceso'],
    ['/#process', 'en', '/en#process'],
    ['/terms', 'en', '/en/terms'],
    ['/terms', 'es', '/terms'],
    ['/', 'en', '/en'],
    ['/productos', 'en', '/en/products'],
    ['https://example.com', 'en', 'https://example.com'],
  ])('%s in %s is %s', (path, locale, expected) => {
    expect(localizePath(path, locale)).toBe(expected);
  });
});

describe('alternatePath', () => {
  it.each([
    ['/', 'es', '/en'],
    ['/en', 'en', '/'],
    ['/terms', 'es', '/en/terms'],
    ['/en/terms', 'en', '/terms'],
    ['/productos', 'es', '/en/products'],
    ['/en/products', 'en', '/productos'],
  ])('%s in %s switches to %s', (path, locale, expected) => {
    expect(alternatePath(path, locale)).toBe(expected);
  });
});
