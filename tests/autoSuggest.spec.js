import {test, expect} from '@playwright/test';

test(' auto suggest', async ({page})=>{
    await page.goto('http://www.google.com');
    await page.locator("//textarea[@id='APjFqb']").fill('playwright');
    const autoOption= await page.locator("//ul[@role='listbox']/li");
    await page.waitForSelector("//ul[@role='listbox']/li");
    // const autoOptionCount= await autoOption.count();
    // for (let i=0;i<autoOptionCount;i++){
    //     const value=await autoOption.nth(i).innerText();
    //     console.log(value);
    //     if(value.includes('playwright github')){
    //         await autoOption.nth(i).click();
    //         break;
    //     }

    for (let opt of autoOption){
        const value=await opt.innerText();
        console.log(value);
        if(value.includes('playwright github')){
            await opt.click();
            break;
        }
    }
  

    await page.waitForTimeout(5000)


});