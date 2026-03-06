const { test } = require('@playwright/test');
const { chromium } = require('playwright');

test('browser maximize', async ({ page }) => {

  await page.goto('https://example.com');

  await page.waitForTimeout(3000);

});
