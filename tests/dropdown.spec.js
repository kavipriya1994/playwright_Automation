import {test , expect} from '@playwright/test';

test('handle dropdown', async({page}) => {
    await page.goto('https://testautomationpractice.blogspot.com/');
    //multiple ways of selecting options from dropdown

    //1st way using selectOption with value attribute
    await page.locator('#country').selectOption('india');
    await page.waitForTimeout(2000);
    await expect(page.locator('#country')).toHaveValue('india');
    await page.waitForTimeout(2000);
    await page.locator('#country').selectOption({label : 'canada'});
    await page.waitForTimeout(2000);
    await expect(page.locator('#country')).toHaveValue('canada');
    await page.waitForTimeout(2000);
    await page.locator('#country').selectOption({index : 4});
    await page.waitForTimeout(2000);
    await expect(page.locator('#country')).toHaveValue('australia');

    // await country.selectOption({ index: 3 });               // select by index
    // await expect(country.evaluate(el => el.value)).not.toBe('');

    await country.selectOption({ value: 'australia' });
    await expect(country).toHaveValue('australia');

    //2nd way using click method
    // await page.locator('#continents').click();
    // await page.locator("option[value='Africa']").click();
    // await page.waitForTimeout(2000); 
    ///3rd way
    //assertion , check no of options in dropdown
    // const option= await page.locator('#country');
    // await option.length;
    // expect(option).toHaveCount(6);
    // console.log(option.count());
    // await page.selectOptions("#country",'india');

//      const dropdownOptions=await page.$$("#country option");
    
//     console.log(await dropdownOptions.length);
//      await page.waitForTimeout(5000);

//     //check presence of an option in dropdown
//    for( const a of dropdownOptions){
//     const b=await a.textContent();
//     if(b=='India'){
//         console.log(b);
//         expect(b).toBeTruthy();
//         break;
//     }
//     else{
//         console.log("India is not present");
//     }
//    }  

// const options= await page.$$("#country option");
// let status=false;
//    for(const opt of options){
//     let value= await opt.textContent();
//     if(value.includes('india')){
//         status=true;
//         break;
//         console.log(value);

//    }
// }






});