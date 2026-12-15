import { join } from 'node:path';
import type { StorybookConfig } from '@storybook/react-vite';

const config: StorybookConfig = {
  // Relative to this folder: the Vitest addon resolves the globs against it, so an absolute
  // path matches no story there.
  stories: [
    '../src/**/*.mdx', // allow-parent-path: Storybook globs are relative to its config folder
    '../src/**/*.stories.@(ts|tsx)', // allow-parent-path: same
  ],
  staticDirs: [{ from: join(process.cwd(), 'src/assets/brands'), to: '/brands' }],
  addons: [
    '@storybook/addon-docs',
    '@storybook/addon-a11y',
    '@storybook/addon-themes',
    '@storybook/addon-vitest',
  ],
  framework: { name: '@storybook/react-vite', options: {} },
  core: { disableTelemetry: true },
};

export default config;
