import{ test, expect} from '@playwright/test';

test ('without page object', async({page})=> {
await page.goto('https://www.demoblaze.com/');
await page.locator('#login2').click();
await page.locator('#loginusername').fill('kaviya');
await page.locator('#loginpassword').fill('Kaviya@123');
await page.locator("button:has-text('Log in')").click();
await page.waitForTimeout(3000);
const user=page.locator('#nameofuser');
await expect(user).toHaveText('Welcome kaviya');


})