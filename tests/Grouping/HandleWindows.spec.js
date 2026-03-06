const { test, expect, chromium } = require('@playwright/test');

test('handle windows', async()=>{
///beforeAll- context 
    const browser= await chromium.launch();
    const context= await browser.newContext();
    const page_1= await context.newPage();
    const page_2= await context.newPage();
    const page_3= await context.newPage();

    const allpage= context.pages();
    console.log('page number: ', allpage.length);

    // await page_1.goto("https://demo.nopcommerce.com/")
    // const head=await page_1.title();
    // console.log(head);

    // await page_2.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login");
    // const head2= await page_2.title();
    // console.log(head2);
    


   // await page_1.waitForTimeout(4000);


})

test('handle multiple windows',async()=>{
    const browser= await chromium.launch();
    const context= await browser.newContext();
    const page1= await context.newPage();
    await page1.goto("https://demo.nopcommerce.com",{waitUntil: 'domcontentloaded', timeout:60000});
    await page1.locator("//a[text()='Facebook']").click();
    const pagePromise= await context.waitForEvent('page');
    const newPage= await pagePromise;

    const page2= await context.newPage();
    

})