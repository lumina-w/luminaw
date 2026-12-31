import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

const stories = [
  'atoms-avatar--playground',
  'atoms-badge--playground',
  'atoms-button--playground',
  'atoms-checkbox--playground',
  'atoms-chip--playground',
  'atoms-choicechip--playground',
  'atoms-code--playground',
  'atoms-divider--playground',
  'atoms-errortext--playground',
  'atoms-eyebrow--playground',
  'atoms-filterchip--playground',
  'atoms-floatingbutton--playground',
  'atoms-heading--playground',
  'atoms-helpertext--playground',
  'atoms-icon--playground',
  'atoms-iconbutton--playground',
  'atoms-indexnumber--playground',
  'atoms-input--playground',
  'atoms-kbd--playground',
  'atoms-label--playground',
  'atoms-languagetoggle--playground',
  'atoms-list--playground',
  'atoms-marker--playground',
  'atoms-navlink--playground',
  'atoms-numeral--playground',
  'atoms-price--playground',
  'atoms-progressbar--playground',
  'atoms-radio--playground',
  'atoms-select--playground',
  'molecules-dateinput--default',
  'molecules-dateinput--selected',
  'atoms-skeleton--playground',
  'atoms-slider--playground',
  'atoms-spinner--standalone',
  'atoms-statusbadge--playground',
  'atoms-statusdot--playground',
  'atoms-switch--playground',
  'atoms-tag--playground',
  'atoms-text--playground',
  'atoms-textarea--playground',
  'atoms-link--playground',
  'atoms-themetoggle--playground',
  'atoms-tooltip--playground',
  'atoms-visuallyhidden--playground',
  'molecules-logo--playground',
  'molecules-meta--playground',
  'molecules-quote--playground',
  'molecules-figure--default',
  'molecules-codeblock--playground',
  'molecules-notice--playground',
  'molecules-stat--default',
  'molecules-breadcrumbs--playground',
  'molecules-tabs--default',
  'molecules-pageloader--default',
  'molecules-field--default',
  'molecules-dropdownmenu--default',
  'molecules-segmentedfilter--default',
  'molecules-toast--default',
  'molecules-field--search',
  'molecules-field--dropdown',
  'molecules-field--textarea',
  'molecules-disclosure--default',
];

for (const theme of ['light', 'dark']) {
  for (const id of stories) {
    test(`${id} passes WCAG 2.2 AA (${theme})`, async ({ page }) => {
      await page.goto(`/iframe.html?id=${id}&globals=theme:${theme}`);
      await page.locator('#storybook-root > *').first().waitFor();
      // Contrast is measured on settled colors, not halfway through a theme transition.
      await page.addStyleTag({
        content:
          '*, *::before, *::after { transition: none !important; animation: none !important; }',
      });
      const analyze = () =>
        new AxeBuilder({ page })
          .include('#storybook-root')
          .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'])
          .analyze();
      // Storybook's a11y addon runs axe in the same frame on load; wait for it to finish.
      let results;
      for (let attempt = 1; ; attempt++) {
        try {
          results = await analyze();
          break;
        } catch (error) {
          if (attempt === 5 || !String(error).includes('Axe is already running')) throw error;
          await page.waitForTimeout(500);
        }
      }
      expect(results.violations).toEqual([]);
    });
  }
}
