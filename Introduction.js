import {test , expect} from '@playwright/test';

test('web tables' , async({page})=>{
    await page.goto("https://testautomationpractice.blogspot.com/");
    //static web tables- it will not constant data"
    //dynmaic web table- it will change constantly like task manager.


    const rows=await page.locator["//table[@name='BookTable']//tr"];
    const cols= await page.locator["//table[@name='BookTable']//tr"];]





})