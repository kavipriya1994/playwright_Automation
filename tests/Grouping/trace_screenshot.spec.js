import {test, expect} from '@playwright/test';

test('trace screenshot', async({page})=>{
    await page.goto("https://www.demoblaze.com/");
    await page.locator('#login2').click();
    await page.locator('#loginusername').fill('fahimTrainer');
    await page.locator('#loginpassword').fill('fahimTrainer');
    await page.getByRole('button',{name:'Log in'}).click();

    await page.waitForTimeout(4000);
    const profile= await page.locator('#nameofuser');
    await page.expect(profile).toBeVisible;
    await page.waitForTimeout(3000);
///under test results-- it will store screenshots
})