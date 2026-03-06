import {test, expect } from '@playwright/test';
import testData from '../test-data.json';
import { HomePage } from '../pages/homePage.js';


test ('text box', async({page})=>{
    const fillInput= new HomePage(page);
    await fillInput.naviagate(testData.url);
    await fillInput.fillname(testData.name);
    await fillInput.fillname(testData.email);

})




module.exports = HomePage;