
const {test, expect}= require('@playwright/test');


test('radio button' , async({page})=> {
    await page.goto('https://testautomationpractice.blogspot.com/');
    const name= await page.locator("//input[@id='male']");
    await name.click();
    //await page.check("//input[@id='male']");
    await page.waitForTimeout(1000);
    //checking radio button is checked or not
    await expect(name).toBeChecked();
    
    await expect(name.isChecked()).toBeTruthy();    
});