import type { BrandName } from '@/brands';

/**
 * The flat colors each mark is painted in, read from its master, which is a raster until a vector
 * replaces it. The Brand page measures contrast with them and a test finds each one in the master.
 */
export const markColors: Record<BrandName, { lightest: string; main: string; darkest: string }> = {
  'lumina-w': { lightest: '#d6f2fd', main: '#1b5bcb', darkest: '#0d3584' },
  wavival: { lightest: '#2a85fe', main: '#2a85fe', darkest: '#2a85fe' },
};
