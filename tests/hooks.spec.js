import { test, except} from '@playwright/test';

let page;
let context;

test('home page' , async({})=>{

    const prodlist= await context.locator('.hrefch');
    const listcount= prodlist.count();
    await expect(prodlist).toBe(9);
    await context.waitForTimeout(3000);
})

test('add product to cart', async({})=>{
await context.getByRole('link',{name:'Iphone 6 32gb'}).click();
await context.getByText('Add to cart').click();
 
context.on('dialog',async dialog=>{
await dialog.message();

await dialog.accept();

})
})




test.beforeAll(async({broswer})=>{
    page= await  browser.newContext();
    context=await page.newPage();
    await context.goto('https://www.demoblaze.com/');
    await context.locator("#login2").click();
    await context.locator("#loginusername").fill("fahimTrainer");
    await context.locator("#loginpassword").fill("fahimTrainer");
    await context.getByRole('button' ,{name:'Log in'});

    

})
test.afterAll(async({})=>{
    await context.locator('#logout2');
    
})
