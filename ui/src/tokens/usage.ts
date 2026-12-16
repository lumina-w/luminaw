import type { BrandFile } from '@/brands';

/** What each brand file is for. Storybook shows it next to the file; a test keeps the list complete. */
export const brandFileUsage: Record<BrandFile, string> = {
  'apple-touch-icon.png': 'iOS home screen icon (180 x 180) on the brand background.',
  'favicon-16x16.png': 'Browser tab icon (16 x 16) for pages that link PNG favicons.',
  'favicon-32x32.png': 'Browser tab icon (32 x 32) for high-density tabs.',
  'favicon.ico': 'Browser tab icon (16, 32 and 48 in one file); link it from every page head.',
  'icon-192.png': 'Web app manifest icon (purpose any) and the mark in the Logo lockup.',
  'icon-512.png': 'Web app manifest icon (purpose any) for splash screens and stores.',
  'icon-maskable-192.png': 'Android adaptive icon (purpose maskable), mark inside the safe zone.',
  'icon-maskable-512.png': 'Android adaptive icon (purpose maskable) for splash screens.',
  'logo-128.webp': 'In-page mark, longest side 128 px (1x).',
  'logo-256.webp': 'In-page mark, longest side 256 px (2x).',
  'logo-512.png': 'Mark at 512 px for consumers that do not take WebP (email, feeds, JSON-LD).',
  'logo-512.webp': 'In-page mark, longest side 512 px (4x).',
  'og-image.png': 'Open Graph and Twitter card (1200 x 630), mark on the brand background.',
};
