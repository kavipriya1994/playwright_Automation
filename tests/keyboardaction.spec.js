const{test , expect}= require('@playwright/test');

test('keyboard action', async({page})=>{

    await page.goto('https://testautomationpractice.blogspot.com/');

    await page.locator('#name').fill("KAVIPRIYA");
    ///cntrl+A
    await page.keyboard.press('ControlOrMeta+A');

    await page.keyboard.press('ControlOrMeta+C');
        //tab
    await page.keyboard.down('Tab');
    await page.keyboard.up('Tab');
    //cntrl+V
    await page.keyboard.press('ControlOrMeta+V');
    await page.waitForTimeout(3000);










})