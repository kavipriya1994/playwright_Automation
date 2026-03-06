import { test , expect} from '@playwright/test';

test ('alert', async({page})=>{
    await page.goto('https://the-internet.herokuapp.com/javascript_alerts');
   
    
    //  page.on('dialog',async(dialog)=>{
    //     console.log(dialog.message());
    //     await expect(dialog.message()).toBe('I am a JS Alert');
    //     await dialog.accept();



    //  })
    //  await page.locator("text=Click for JS Alert").click();
    // // Handling alert box
    //dialog listerner we are triggering before the alert is opened
    
    //     page.on('dialog', async ( dialog ) => {
    //         console.log(dialog.message());
    //         await expect(dialog.message()).toBe('I am a JS Alert');
    //          await dialog.dismiss();

    // })
    // //after setting up the listener we are triggering the alert box    
    //  await page.locator("text=Click for JS Alert").click();
        //
    
     //prompt alert box// enter in the alert text box
    // page.on('dialog', async(dialog)=>{
    //     console.log(dialog.message());
    //     await expect(dialog.message()).toBe('I am a JS prompt');    
    //     await dialog.accept('playwright');

    // })
    // await page.getByText('Click for JS Prompt').click();
    // await page.waitForTimeout(4000);
    // await expect(page.getByText('You entered: playwright')).toBeVisible();
    // const message= await page.getByText('You entered: playwright').textContent();
    // console.log(message);
    // await page.waitForTimeout(3000);


    page.on('dialog',async(dialog)=>{
        if(dialog.message()==='I am a JS Alert'){
            await dialog.accept();
            console.log(dialog.message());
        }
        else if(dialog.message()==='I am a JS Confirm')
        {
            await dialog.dismiss();
            console.log(dialog.message());
        }
        else 
             {
            
            await dialog.accept('playwright');
            console.log(dialog.message());
              }

    })
    await page.locator("text=Click for JS Alert").click();
    await page.waitForTimeout(4000);
    await page.locator("text=Click for JS Confirm").click();
    await page.waitForTimeout(4000);
    await page.locator("text=Click for JS Prompt").click();
    await page.waitForTimeout(4000);
    await expect(page.getByText('You entered: playwright')).toBeVisible();
  
 }) ;

    