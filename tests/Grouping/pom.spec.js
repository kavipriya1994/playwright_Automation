import {test, expect} from '@playwright/test';
import {loginpagenew} from '../../pages/loginpagenew.js';


test(' navigate url', async({page})=>{
    const loginpage= new loginpagenew(page);
    await loginpage.goto();
    await loginpage.login('kaviya', 'Kaviya@123');
    await page.waitForTimeout(3000);    

})


