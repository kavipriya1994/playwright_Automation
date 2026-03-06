//hidden dropdown, download selector hub install, inspect and down select selector hub and side you can see setting button in that turn on debugger and 
//settings ignore list unselect content scripts injected by extensions
import {test, expect} from '@playwright/test';
import fs from 'fs';
import path from 'path';
const file = path.resolve(__dirname, '../test data/user.json');
//const user = JSON.parse(fs.readFileSync(file, 'utf8'));
//const userInfo = user.validUser;


test ('hiddendropdown', async({page})=>{
    await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');
    await page.waitForTimeout(5000);
    await page.locator("//input[@name='username']").fill(user.username);
    await page.locator("//input[@name='password']").fill('admin123');
    await page.locator("//button[@type='submit']").click();
    await page.locator("//span[text()='PIM']").click();
    await page.waitForTimeout(2000);
    // await page.locator("//div[@class='oxd-table-filter-header-options']").click();
    await page.locator("//div[@class='oxd-select-text--after']").nth(1).click();
     await page.waitForTimeout(3000);

    await page.waitForSelector("//div[@role='option']//span");

    const dropdown= await page.$$("//div[@role='option']//span");
    // const dropdowncount=await dropdown.count();
    // console.log(dropdowncount);
    // for (let i=0;i<dropdowncount-1;i++){
    //     const value=await dropdown.nth(i).textContent();
    //     console.log(value); 
    for (const select  of dropdown){
        const value= await select.textContent();
        console.log(value);
    }

});




