import { expect, test } from '@playwright/test';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';

interface IndexEntry {
  id: string;
  type: 'story' | 'docs';
}

const index = JSON.parse(
  // The suite runs from the package folder, where `storybook:build` leaves the index.
  readFileSync(resolve('storybook-static/index.json'), 'utf8'),
) as { entries: Record<string, IndexEntry> };

const stories = Object.values(index.entries).filter((entry) => entry.type === 'story');

// Calendars mark today and countdowns read the clock: a fixed date keeps their baselines valid.
test.beforeEach(({ page }) => page.clock.setFixedTime(new Date('2026-12-15T15:00:00Z')));

for (const theme of ['light', 'dark'] as const) {
  for (const { id } of stories) {
    test(`${id} in ${theme}`, async ({ page }) => {
      await page.goto(`/iframe.html?id=${id}&viewMode=story&globals=theme:${theme}`);
      await page.locator('#storybook-root > *').first().waitFor();
      await page.evaluate(() => document.fonts.ready);
      await expect(page).toHaveScreenshot(`${theme}/${id}.png`, { fullPage: true });
    });
  }
}

// Forced colours (Windows high contrast) for the atoms, the states every component builds on:
// a selected or checked state must still differ from its resting one.
for (const { id } of stories.filter((story) => story.id.startsWith('atoms-'))) {
  test(`${id} in forced colors`, async ({ page }) => {
    await page.emulateMedia({ forcedColors: 'active' });
    await page.goto(`/iframe.html?id=${id}&viewMode=story&globals=theme:light`);
    await page.locator('#storybook-root > *').first().waitFor();
    await page.evaluate(() => document.fonts.ready);
    await expect(page).toHaveScreenshot(`forced-colors/${id}.png`, { fullPage: true });
  });
}
