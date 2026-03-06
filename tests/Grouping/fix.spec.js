import {test, expect } from '@playwright/test';

test('handle frame', async({page}) => {
    
    await page.goto('https://ui.vision/demo/webtest/frames/', { waitUntil: 'domcontentloaded', timeout: 60000 });  
    await page.waitForTimeout(4000);
    const allframes=await page.frames();
    console.log("total frames"+allframes.length);

});