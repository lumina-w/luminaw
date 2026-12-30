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
    'storybook-addon-pseudo-states',
  ],
  framework: { name: '@storybook/react-vite', options: {} },
  // react-docgen-typescript resolves the type unions of the props (an icon or a disabled reason
  // required only in some cases), which react-docgen reports as unknown or drops.
  typescript: {
    reactDocgen: 'react-docgen-typescript',
    reactDocgenTypescriptOptions: {
      propFilter: (prop) =>
        prop.name === 'children' || !prop.parent || !prop.parent.fileName.includes('node_modules'),
      shouldExtractLiteralValuesFromEnum: true,
      shouldRemoveUndefinedFromOptional: true,
    },
  },
  core: { disableTelemetry: true },
};

export default config;
