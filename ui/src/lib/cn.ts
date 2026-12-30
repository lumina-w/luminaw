import { extendTailwindMerge } from 'tailwind-merge';
import { textStyleTokens } from '@/tokens/token-names';

// The theme's own keys (src/styles/theme.css), so a consumer class replaces the library's.
const merge = extendTailwindMerge({
  extend: {
    theme: {
      text: [...textStyleTokens],
      spacing: [
        'touch',
        'control-sm',
        'control-md',
        'control-lg',
        'header',
        'gutter',
        'section',
        'section-compact',
      ],
      container: ['content'],
      radius: ['surface', 'control'],
      shadow: ['featured', 'overlay'],
      ease: ['standard', 'enter', 'exit'],
    },
  },
});

export function cn(...classes: Array<string | false | null | undefined>): string {
  return merge(...classes);
}
