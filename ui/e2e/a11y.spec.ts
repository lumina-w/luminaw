import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

const stories = [
  'atoms-avatar--default',
  'atoms-badge--default',
  'atoms-button--playground',
  'atoms-checkbox--default',
  'atoms-chip--default',
  'atoms-choicechip--default',
  'atoms-code--default',
  'atoms-divider--default',
  'atoms-errortext--default',
  'atoms-eyebrow--default',
  'atoms-filterchip--default',
  'atoms-floatingbutton--default',
  'atoms-heading--default',
  'atoms-helpertext--default',
  'atoms-icon--default',
  'atoms-iconbutton--default',
  'atoms-index--default',
  'atoms-input--default',
  'atoms-kbd--default',
  'atoms-label--default',
  'atoms-languagetoggle--default',
  'atoms-list--default',
  'atoms-marker--default',
  'atoms-navlink--default',
  'atoms-numeral--default',
  'atoms-price--default',
  'atoms-progressbar--default',
  'atoms-radio--default',
  'atoms-select--default',
  'molecules-dateinput--default',
  'molecules-dateinput--selected',
  'atoms-skeleton--default',
  'atoms-slider--default',
  'atoms-spinner--default',
  'atoms-statusbadge--default',
  'atoms-statusdot--default',
  'atoms-switch--default',
  'atoms-tag--default',
  'atoms-text--default',
  'atoms-textarea--default',
  'atoms-textlink--default',
  'atoms-themetoggle--default',
  'atoms-tooltip--default',
  'atoms-visuallyhidden--default',
  'molecules-logo--default',
  'molecules-meta--default',
  'molecules-quote--default',
  'molecules-figure--default',
  'molecules-codeblock--default',
  'molecules-notice--default',
  'molecules-stat--default',
  'molecules-breadcrumbs--default',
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

// The Foundations pages are written docs, not stories: they render in the docs root.
const foundations = [
  'colors',
  'typography',
  'spacing',
  'shape',
  'elevation',
  'motion',
  'iconography',
  'brand',
];

// Guides are written docs too, rendered the same way.
const guides = ['brand-files'];

for (const page of guides) {
  test(`Guides/${page} passes WCAG 2.2 AA`, async ({ page: browser }) => {
    await browser.goto(`/iframe.html?viewMode=docs&id=guides-${page}--docs`);
    await browser.locator('#storybook-docs h1').waitFor();
    const results = await new AxeBuilder({ page: browser })
      .include('#storybook-docs')
      .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'])
      .analyze();
    expect(results.violations).toEqual([]);
  });
}

for (const page of foundations) {
  test(`Foundations/${page} passes WCAG 2.2 AA`, async ({ page: browser }) => {
    await browser.goto(`/iframe.html?viewMode=docs&id=foundations-${page}--docs`);
    await browser.locator('#storybook-docs h1').waitFor();
    const results = await new AxeBuilder({ page: browser })
      .include('#storybook-docs')
      .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'])
      .analyze();
    expect(results.violations).toEqual([]);
  });
}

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
