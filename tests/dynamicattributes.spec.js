const{test, expect}= require('@playwright/test');

test('dynamic attribute', async({page})=>{
    await page.goto("https://testautomationpractice.blogspot.com/");
    for (let i=0;i<=4;i++){
        //const button= await page.locator("//button[@name='start'] or [@name='stop']");
        //const button= await page.locator("//button[contains(@name='st']");
        const button= await page.locator("//button[starts-with(@name,'st')]");
       
        await button.click();
        console.log(await button.textContent());
        await page.waitForTimeout(3000);
    
    }
})