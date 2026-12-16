import { withThemeByDataAttribute } from '@storybook/addon-themes';
import type { Preview } from '@storybook/react-vite';
import '@/styles/fonts.css';
import '@/styles/index.css';

const preview: Preview = {
  parameters: {
    layout: 'fullscreen',
    // The same WCAG 2.2 AA rule set as the Playwright suite (e2e/a11y.spec.ts). The
    // best-practice landmark rules do not apply: a story shows the component twice, once
    // per surface.
    a11y: {
      test: 'error',
      options: { runOnly: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'] },
    },
    options: {
      storySort: {
        method: 'alphabetical',
        order: [
          'Guides',
          'Foundations',
          ['*', ['Default', '*']],
          'Atoms',
          [
            'Avatar',
            'Badge',
            'Button',
            ['Default', 'Secondary', 'Ghost', 'Tertiary', '*'],
            'Checkbox',
            'Chip',
            'ChoiceChip',
            'Code',
            'Divider',
            'ErrorText',
            'Eyebrow',
            'FilterChip',
            'FloatingButton',
            'Heading',
            'HelperText',
            'Icon',
            'IconButton',
            'Index',
            'Input',
            'Kbd',
            'Label',
            'LanguageToggle',
            'List',
            'Marker',
            'NavLink',
            'Numeral',
            'Price',
            'ProgressBar',
            'Radio',
            'Select',
            'Skeleton',
            'Slider',
            'Spinner',
            'StatusBadge',
            'StatusDot',
            'Switch',
            'Tag',
            'Text',
            'Textarea',
            'TextLink',
            'ThemeToggle',
            'Tooltip',
            'VisuallyHidden',
            '*',
          ],
          'Molecules',
          ['*', ['Default', '*']],
          'Organisms',
          ['*', ['Default', '*']],
          'Templates',
          ['*', ['Default', '*']],
        ],
      },
    },
  },
  decorators: [
    // White frame in the light theme so colors read true; the dark theme keeps its canvas.
    (Story, context) => (
      <div
        className={`min-h-screen p-4 text-fg ${context.globals['theme'] === 'dark' ? 'bg-canvas' : 'bg-white'}`}
      >
        <Story />
      </div>
    ),
    withThemeByDataAttribute({
      themes: { light: 'light', dark: 'dark' },
      defaultTheme: 'light',
      attributeName: 'data-theme',
    }),
  ],
};

export default preview;
