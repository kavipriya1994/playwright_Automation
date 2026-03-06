import {test, expect} from '@playwright/test';


test('switch tabs',async({browser})=>{
    const context = await browser.newContext();
    const page = await context.newPage();
    const page2 = await context.newPage();
    const page3 = await context.newPage();

    await page.goto("https://freelance-learn-automation.vercel.app/login");
    await page.waitForTimeout(6000);


    const [newPage]= await Promise.all
        (
            [
            context.waitForEvent('page'),
            page.locator("(//a[contains(@href,'facebook')])[1]").click(),
            await page.waitForTimeout(3000)
            ]
    )
   await newPage.waitForLoadState(),
   await expect(newPage).toHaveTitle('Selenium Webdriver questions and answers | Facebook')
   const allpages= await context.pages();
   console.log(allpages.length);
   await page3.bringToFront();
   await page.waitForTimeout(3000);

   
})

