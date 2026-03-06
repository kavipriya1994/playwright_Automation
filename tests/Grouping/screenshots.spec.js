const{ test, expect, chromium} = require('@playwright/test');
//screenshot
//full page screenshot, web element screenshot

test('page screenshot', async({page})=>{
await page.goto('https://testautomationpractice.blogspot.com/',{waitUntil: 'domcontentloaded'});
await page.screenshot({path:'tests/screenshots/'+ Date.now() +'HomePage.png'});
await page.waitForTimeout(4000);

})

test('Full page screenshot', async({page})=>{
    await page.goto('https://testautomationpractice.blogspot.com/',{waitUntil: 'domcontentloaded'});
    await page.screenshot({path:'tests/screenshots/'+ Date.now() +'FullPage.png',fullPage: true});
})

test('Element Screenshot', async({page})=>{
   await page.goto('https://testautomationpractice.blogspot.com/',{waitUntil: 'domcontentloaded'});
    await page.getByText('Automation Testing Practice').screenshot({path:'tests/screenshots/'+ Date.now() +'Element.png'});
})


