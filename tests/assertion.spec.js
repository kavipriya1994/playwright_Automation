import{ test, expect } from '@playwright/test';
test('has title', async ({page}) => {
    await page.goto('https://demo.nopcommerce.com/');
    await expect(page).toHaveTitle(/nopCommerce demo store/);
    await page.waitforTimeout(3000);
});


test('search', async({page})=> {
    await page.goto('https://demo.nopcommerce.com/'); 
    await page.fill('input[id="small-searchterms"]', 'Apple MacBook Pro 13-inch');  
    await page.click('button[type="submit"]');
    const firstProduct = await page.textContent('.product-title a'); 
    expect(firstProduct).toContain('Apple MacBook Pro 13-inch');        
    await page.waitforTimeout(3000); 
});