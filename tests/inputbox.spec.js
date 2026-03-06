const {test,expect}= require('@playwright/test');
test('text box' , async({page})=> {
    await page.goto('https://testautomationpractice.blogspot.com/');
    const name= await page.getByPlaceholder('Enter Name');

    await expect(name).toBeVisible();
    console.log("Name field is visible");
    await expect(name).toBeEnabled();
    console.log("Name field is enabled");
    await expect(name).toBeEditable();
    console.log("Name field is editable");
    await name.fill('kavipriya');
    await expect(name).toHaveText('kavipriya');
    await page.waitForTimeout(1000);
});