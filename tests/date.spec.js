import{test, except } from '@playwright/test';

test('date picker', async({page})=>{

    await page.goto("https://testautomationpractice.blogspot.com/");
    // ///approach 1:
    
    const dateTxt= await page.locator('#datepicker');
    // await dateTxt.fill('07/07/2023');

    // await page.waitForTimeout(3000);


    //approach 2
    let year="2026";
    let month="September";
    let days="07";
    await dateTxt.click();
    while(true){
        const mon= await page.locator("//span[@class='ui-datepicker-month']").textContent();
        const yr= await page.locator("//span[@class='ui-datepicker-year']").textContent();
        
        if(mon==month && yr==year){
            break;
        }
        
        await page.locator("//span[contains(@class,'gle-e')]").click();

    }
    let dates= await page.$$("//table[@class='ui-datepicker-calendar']//a");
    for (let i=0;i<=dates.length;i++){
        
        const dt_text= await dates[i].textContent();
        if (dt_text==days){
            await dates.nth(i).click();
            break;
        }
        else{
            continue;
        }
        

        }
    });
    






   





