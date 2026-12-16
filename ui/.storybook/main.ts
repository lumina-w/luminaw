import { readdirSync } from 'node:fs';
import { join } from 'node:path';
import type { StorybookConfig } from '@storybook/react-vite';

const config: StorybookConfig = {
  // Relative to this folder: the Vitest addon resolves the globs against it, so an absolute
  // path matches no story there.
  stories: [
    '../src/**/*.mdx', // allow-parent-path: Storybook globs are relative to its config folder
    '../src/**/*.stories.@(ts|tsx)', // allow-parent-path: same
  ],
  // Each brand's generated files, at the paths the package publishes: /brands/<brand>/<file>.
  staticDirs: readdirSync(join(process.cwd(), 'src/brands')).map((brand) => ({
    from: join(process.cwd(), 'src/brands', brand, 'generated'),
    to: `/brands/${brand}`,
  })),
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
