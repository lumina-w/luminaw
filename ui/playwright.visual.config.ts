import { defineConfig } from '@playwright/test';

/*
 * Visual regression (design system standard, section 8): every story of the built Storybook,
 * in light and dark, against the baselines in visual/baselines. Baselines are made and
 * compared only inside the `dev` image of ui/Dockerfile, so fonts and rendering match between
 * a workstation and CI; outside it the suite refuses to run.
 */
if (!process.env.PLAYWRIGHT_BROWSERS_PATH?.startsWith('/opt/playwright')) {
  throw new Error(
    'test:visual runs only in the dev image: docker compose --env-file .env.local --profile ui run --rm ui pnpm run test:visual',
  );
}

export default defineConfig({
  testDir: './visual',
  fullyParallel: true,
  forbidOnly: Boolean(process.env.CI),
  retries: 0,
  reporter: process.env.CI ? [['list'], ['html', { open: 'never' }]] : 'list',
  snapshotPathTemplate: '{testDir}/baselines/{arg}{ext}',
  expect: {
    toHaveScreenshot: { animations: 'disabled', caret: 'hide', maxDiffPixelRatio: 0.001 },
  },
  use: {
    baseURL: 'http://ui.luminaw.localhost:6006',
    viewport: { width: 1280, height: 720 },
    deviceScaleFactor: 1,
    reducedMotion: 'reduce',
  },
  webServer: {
    command: 'pnpm run preview-storybook --host 0.0.0.0',
    port: 6006,
    reuseExistingServer: !process.env.CI,
    timeout: 60000,
  },
});
