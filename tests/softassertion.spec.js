import{ test, expect } from '@playwright/test';
test('has title', async ({page}) => {
    await page.goto('https://demo.nopcommerce.com/');
    await expect(page).toHaveTitle(/nopCommerce demo store/);
    await expect.soft(page).toHaveURL('https://demo.nopcommerce.com/');
    console.log("Title and URL assertion completed");

});