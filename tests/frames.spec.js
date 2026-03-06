import{ test, expect } from '@playwright/test';

test('handle frame', async ({page}) => {
    
    await page.goto('https://ui.vision/demo/webtest/frames/', { waitUntil: 'domcontentloaded', timeout: 60000 });  
    await page.waitForTimeout(4000);
    const allframes=await page.frames();
    console.log("total frames"+allframes.length);

//     const frame1 = frames.find(frame =>
//   frame.url().includes('frame_1.html')
// );
//get frame through url
const frame1= page.getByText({url: 'https://ui.vision/demo/webtest/frames/frame_1.html'});

///get frame by name
//const frame1=page.frame({name:'value'});
//get frame by locator
const frame2= await page.frameLocator("//frame[@src='frame_2.html']").locator("//input[@name='mytext2']");
await frame2.fill("frame2");


//frame3
const frame3= await page.frame({url:'https://ui.vision/demo/webtest/frames/frame_3.html'});
frame3.locator("//input[@name='mytext3']").fill("frame3");
await page.waitForTimeout(3000);
//iframe (frame inside frame)

const childFrame= await frame3.childFrames();
console.log(childFrame.length);
childFrame[0].locator("#i21").check();
await page.waitForTimeout(5000);


});