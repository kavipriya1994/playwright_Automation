const{test , expect} = require ('@playwright/test');
import testData from "../fixtures/testData.json";


test('drag and drop' , async({page})=>{
    await page.goto(testData.url);

    const drag= await page.locator('#draggable');
    const drop= await page.locator('#droppable');
    //approach 1
    await drag.hover();
    await page.mouse.down();
    await drop.hover();
    await page.mouse.up()
    await page.waitForTimeout(3000);

    //approach 2
    await drag.dragTo(drop);
    await page.waitForTimeout(3000);
})