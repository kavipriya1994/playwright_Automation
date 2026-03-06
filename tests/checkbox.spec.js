import{ test, expect} from '@playwright/test';
test ('check box', async({page})=>{
    await page.goto('https://testautomationpractice.blogspot.com/');
    //await page.locator("//input[@id='sunday']").check();
    const box=await page.locator("//input[@id='sunday']");
    await box.click();
    await expect(box).toBeChecked();
    await expect(box.isChecked()).toBeTruthy();
    
    await page.waitForTimeout(1000);
    //const checkboxex=["//input[@id='sunday']","//input[@id='monday']","//input[@id='tuesday']"];
    // for (const a of checkboxex){
    //     await page.locator(a).check();
    //     await expect(page.locator(a)).toBeChecked();
    // }
    const allcheckbox= await page.$$("//input[@class='form-check-input' and @type='checkbox']");
    for(const i of allcheckbox){
        await i.check();
        await page.waitForTimeout(2000);
      
    }
    


});                                                                