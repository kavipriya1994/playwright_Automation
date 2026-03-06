import {test , expect} from '@playwright/test';

// test('Mouse Hover action', async({page})=>{
//     // await page.goto('https://demo.nopcommerce.com/');

//     // const comp=await page.getByRole('button',{name:'computers'});
//     // const elec= await page.getByRole('button',{name:'Electronics'});

//     // //mouse hover
//     // await comp.hover();
//     // await page.waitForTimeout(2000);
//     // await elec.hover();
//     // await page.waitForTimeout(4000);

//     //rightclick

//     await page.goto('https://swisnl.github.io/jQuery-contextMenu/demo.html',{waitUntil:'domcontentloaded',timeout:60000});
//     const button=await page.locator("//span[text()='right click me']");
//     await button.click({button: 'right'});
//    await page.waitForTimeout(2000);
//    await page.locator("//span[text()='Delete']").click();
//    await page.waitForTimeout(2000);
//    page.on('dialog', async(dialog)=>{
//     console.log(dialog.message());
//     await dialog.accept();
//     await page.waitForTimeout(2000);
//    })
//double click 
test ('double click',async({page})=>{
    await page.goto("https://testautomationpractice.blogspot.com/");
        const b1=await page.getByRole('button',{name:'Copy Text'});
        const box1= await page.locator("#field1");
         const box2= await page.locator("#field1");
        await b1.dblclick();
        await expect(box2).toHaveValue('Hello World!');
        await page.waitForTimeout(3000);


    


})
