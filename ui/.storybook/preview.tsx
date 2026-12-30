import { withThemeByDataAttribute } from '@storybook/addon-themes';
import {
  CodeOrSourceMdx,
  DocsContainer,
  type DocsContainerProps,
} from '@storybook/addon-docs/blocks';
import type { Preview } from '@storybook/react-vite';
import { type ComponentProps, Fragment, type ReactNode, useEffect } from 'react';
import { themes } from 'storybook/theming';
import '@/styles/fonts.css';
import '@/styles/index.css';
// eslint-disable-next-line no-restricted-imports -- docs.css sits beside this file, outside src
import './docs.css';
import { separatorBreaks } from '@/foundations/blocks';
import { DocsContents } from '@/foundations/docs-contents';
import { labelTableCells } from '@/foundations/docs-table-labels';

/**
 * Inline code of a docs page (Markdown backticks) wraps only at its separators, like the code of a
 * docs table, so a long path or token never widens the page or breaks inside a word. Code blocks
 * keep Storybook's own rendering.
 */
function DocsCode({ children, className, ...props }: ComponentProps<typeof CodeOrSourceMdx>) {
  if (typeof children !== 'string' || className?.includes('language-') || children.includes('\n'))
    return (
      <CodeOrSourceMdx className={className} {...props}>
        {children}
      </CodeOrSourceMdx>
    );
  return (
    <CodeOrSourceMdx className={className} {...props}>
      {separatorBreaks(children).map((part, index) => (
        <Fragment key={index}>
          {index > 0 && <wbr />}
          {part}
        </Fragment>
      ))}
    </CodeOrSourceMdx>
  );
}

/**
 * Names the sidebar section of the docs page on `<html>` (`foundations` for Foundations/Colors),
 * from the story id Storybook keeps in the iframe URL, so docs.css can style one section only
 * without changing the markup of any page.
 */
function markDocsSection() {
  const section = new URLSearchParams(window.location.search).get('id')?.split('-')[0];
  if (section) document.documentElement.setAttribute('data-docs-section', section);
  else document.documentElement.removeAttribute('data-docs-section');
}

/**
 * On a Foundations or Guides page, labels every table cell with its column name (and the rows a story adds
 * later), so the tables can stack on a phone like the component tables.
 */
function WrittenPageTableLabels() {
  useEffect(() => {
    const section = document.documentElement.getAttribute('data-docs-section');
    if (section !== 'foundations' && section !== 'guides') return;
    const root = document.querySelector('.sbdocs-content');
    if (!root) return;
    labelTableCells(root);
    const observer = new MutationObserver(() => labelTableCells(root));
    observer.observe(root, { childList: true, subtree: true });
    return () => observer.disconnect();
  });
  return null;
}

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
    docs: {
      theme: themes.light,
      components: { code: DocsCode },
      // Every docs page lists its H2 and H3 headings in the Contents list at its right.
      container: ({ children, context }: DocsContainerProps & { children: ReactNode }) => {
        markDocsSection();
        return (
          <DocsContainer context={context} theme={themes.light}>
            {children}
            <DocsContents />
            <WrittenPageTableLabels />
          </DocsContainer>
        );
      },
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
    (Story, context) =>
      context.tags.includes('experimental') ? (
        // A component not yet on the docs standard: its stories draw both surfaces themselves, on
        // a white frame in the light theme so colors read true.
        <div
          className={`min-h-screen p-4 text-fg ${context.globals['theme'] === 'dark' ? 'bg-canvas' : 'bg-white'}`}
        >
          <Story />
        </div>
      ) : (
        // The example sits centered both ways; a story that fills its row sets its own width.
        <div className="flex flex-1 flex-col items-center justify-center bg-canvas p-4 text-fg">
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
