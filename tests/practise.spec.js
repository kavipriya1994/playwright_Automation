import { test, expect } from '@playwright/test';

test('Text box', async ({ page }) => {
    await page.goto('https://testautomationpractice.blogspot.com/');

    // name input
    const name = page.getByPlaceholder('Enter Name');
    await name.fill('kavi');
    await expect(name).toHaveValue('kavi');

    // checkbox
    const days = page.locator('//input[@id="tuesday"]');
    await days.check();

    // select country
    const country = page.getByLabel('Country:');
        await country.selectOption({ label: 'India' });
        await expect(country).toHaveValue('india');

    await page.getByLabel('Country:').selectOption(['india', 'japan']);
    await page.waitForTimeout(1000);
});
