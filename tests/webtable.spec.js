import { test, expect} from '@playwright/test';

test ('static webtable', async({page})=>{

    await page.goto('https://testautomationpractice.blogspot.com/');

    const rows= await page.locator("//table[@name='BookTable']//tr");
    const cols= await page.locator("//table[@name='BookTable']//tr/th");
    const row_C= await rows.count();
    const cols_C= await cols.count();
console.log(row_C,cols_C);
for(let i=1;i<=row_C;i++){
    for(let j=1;j<=cols;j++){
        let result="";
        if(i==1){
              const text= await page.locator("//table[@name='BookTable']//tr["+i+"]/th["+j+"]").textContent();
             console.log(text);
             result+=text+"\t";
        }
        else{
            if(i==1){
              const text= await page.locator("//table[@name='BookTable']//tr["+i+"]/td["+j+"]").textContent();
             console.log(text);
             result+=text +"\t";

            }
        }
        console.log(result);
    }
}



})