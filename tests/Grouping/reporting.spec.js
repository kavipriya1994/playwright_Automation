const{test, expect} = require('@playwright/test');

test('report 1', async({page})=>{

    await page.goto('https://www.demoblaze.com/');
    await expect(page).toHaveTitle('STORE');
    await page.waitForTimeout(3000);

})

test('report 2', async({page})=>{
    await page.goto('https://testautomationpractice.blogspot.com/');
    await expect(page).toHaveTitle('Automation Testing Practice');
})
test('report 3', async({page})=>{
    await page.goto('https://demo.nopcommerce.com/');
    await expect(page).toHaveTitle('nopCommerce demo store. Home page title');
})
