import { expect, test } from '@playwright/test';

test('opens the TTA cart page', async ({ page }) => {
    await page.goto('https://app.thetestingacademy.com/playwright/ttacart/');
    await expect(page).toHaveURL(/ttacart/);
});