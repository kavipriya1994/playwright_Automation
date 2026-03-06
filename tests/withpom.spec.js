import{test, expect} from '@playwright/test';
import {LoginPage} from '../pages/LoginPage.js';
import {HomePage} from '../pages/HomePage.js';      
import{CartPage} from '../pages/CartPage.js';  
import {loginData} from '../test _data/userData.json';

loginData.forEach((item,index)=>{
    
test('with page object ${index+1}', async({page})=> {     
    const loginPage= new LoginPage (page);
    const homePage= new HomePage (page);
    await loginPage.goto(); 
    ///data from json

    await loginPage.login(item.username, item.password);
    await page.waitForTimeout(3000);

    await homePage.addproducttocart('Apple monitor 24');
    await page.waitForTimeout(3000);
    await homePage.gotoCart();

    const cart= new CartPage (page);
    const status= await cart.verifyProductinCart('Apple monitor 24');
    await expect (status).toBeTruthy();

})

});



