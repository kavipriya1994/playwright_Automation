import { test , expect} from '@playwright/test';

test ('alert', async({page})=>{
    await page.goto('https://testautomationpractice.blogspot.com/');
    await page.getByRole('checkbox',{name:'Sunday'}).check();
    await page.getByRole('checkbox',{name:'Sunday'}).check();
    await page.getByRole('textbox',{name:'Enter Name'}).fill('fahim');
    await page.waitForTimeout(3000);
});