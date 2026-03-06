import {test , except} from '@playwright/test';
 test ('dynmaic web tables', async({page})=>{
    await page.goto("https://testautomationpractice.blogspot.com/");

    let pages= await page.locator("//ul[@id='pagination']/li");

    let rows= await page.locator("//table[@id='productTable']//tr");
    let cols= await page.locator("//table[@id='productTable']//tr/th");

    let pages_c= await pages.count();
    let rows_c= await rows.count();
    let cols_c= await cols.count();

    console.log(pages_c,rows_c,cols_c);
    let head="";
    for(let h=1;h<=cols_c-1;h++);
    let heading=await page.locator


 })