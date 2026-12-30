import { expect, test } from '@playwright/test';

for (const id of ['atoms-floatingbutton--default', 'atoms-floatingbutton--secondary']) {
  test(`${id} shows both surfaces`, async ({ page }) => {
    await page.goto(`/iframe.html?id=${id}&viewMode=story`);
    await expect(page.getByRole('region', { name: 'light surface' })).toBeVisible();
    await expect(page.getByRole('region', { name: 'dark surface' })).toBeVisible();
  });
}

test('spinner respects reduced motion', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/iframe.html?id=atoms-spinner--playground&viewMode=story');
  const spinner = page.locator('.w-spin').first();
  await expect(spinner).toBeVisible();
  await expect
    .poll(() => spinner.evaluate((node) => getComputedStyle(node).animationName))
    .toBe('none');
});

test('native disabled fields show their reason on focus', async ({ page }) => {
  await page.goto('/iframe.html?id=atoms-input--disabled&viewMode=story');
  const field = page.getByRole('textbox', { name: 'Name' }).first();
  await expect(field).toBeDisabled();
  const descriptionId = await field.getAttribute('aria-describedby');
  expect(descriptionId).toBeTruthy();
  await field.locator('..').focus();
  // The field is described by the hidden reason; the bubble is the visible copy.
  await expect(field).toHaveAccessibleDescription(/Set by your account/);
  await expect(
    page.locator('[data-tooltip-content]', { hasText: 'Set by your account' }).first(),
  ).toBeVisible();
});

test('secondary floating button links back to the top', async ({ page }) => {
  await page.goto('/iframe.html?id=atoms-floatingbutton--secondary&viewMode=story');
  const link = page.getByRole('link', { name: 'Back to top' }).first();
  await expect(link).toHaveAttribute('href', '#top');
  await expect(link).toHaveClass(/w-floating-button--secondary/);
});

test('multiple choice chips allow independent selections', async ({ page }) => {
  await page.goto('/iframe.html?id=atoms-choicechip--multiple&viewMode=story');
  const light = page.getByRole('region', { name: 'light surface' });
  const dark = page.getByRole('region', { name: 'dark surface' });
  await light.getByRole('checkbox', { name: 'Design' }).check();
  await expect(light.getByRole('checkbox', { name: 'Development' })).toBeChecked();
  await expect(light.getByRole('checkbox', { name: 'Design' })).toBeChecked();
  await expect(dark.getByRole('checkbox', { name: 'Design' })).not.toBeChecked();
});
