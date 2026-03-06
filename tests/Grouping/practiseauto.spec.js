import{test,expect,chromium} from '@playwright/test';
test('frames', async({page})=>{
        await page.goto('https://ui.vision/demo/webtest/frames/', { waitUntil: 'domcontentloaded', timeout: 60000 });
        await page.waitForTimeout(4000);
        const allframe=await page.frames();
        console.log("total frames"+allframe.length);

        const frame3= await page.frame({url:'https://ui.vision/demo/webtest/frames/frame_3.html'});
        await frame3.locator('//input[@name=\'mytext3\']').fill("frame3");

        

   
        await page.waitForTimeout(3000);
})
