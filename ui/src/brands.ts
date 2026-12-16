/**
 * Brands with their own mark.
 * Files are published as package subpaths, not bundled into JavaScript:
 * `@luminaw/ui/brands/<brand>/<file>`. scripts/generate-brands.mjs builds them from
 * src/brands/<brand>/source/, so these names are the ones it writes.
 */
export const brands = ['lumina-w', 'wavival'] as const;
export type BrandName = (typeof brands)[number];

export const brandFiles = [
  'apple-touch-icon.png',
  'favicon-16x16.png',
  'favicon-32x32.png',
  'favicon.ico',
  'icon-192.png',
  'icon-512.png',
  'icon-maskable-192.png',
  'icon-maskable-512.png',
  'logo-128.webp',
  'logo-256.webp',
  'logo-512.png',
  'logo-512.webp',
  'og-image.png',
] as const;
export type BrandFile = (typeof brandFiles)[number];
