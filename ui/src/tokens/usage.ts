import type { BrandFile } from '@/brands';

/** What each brand file is for. Storybook shows it next to the file; a test keeps the list complete. */
export const brandFileUsage: Record<BrandFile, string> = {
  'logo.webp': 'Full logo for headers, footers, social images and documents.',
  'favicon.ico': 'Browser tab icon; link it from every page head.',
  'apple-touch-icon.png': 'iOS home screen icon (180 x 180).',
  'icon-192.png': 'Web app manifest icon and the mark in the Logo lockup.',
  'icon-512.png': 'Web app manifest icon for splash screens and stores.',
  'icon-maskable-512.png': 'Android adaptive icon; the safe zone keeps the mark uncropped.',
};
