exports.HomePage=
class HomePage{
    constructor(page){
        this.page=page;
        this.productList="//div[@id='tbodyid']//h4/a";
        this.addToCartButton="//a[text()='Add to cart']";
        this.cart="//a[text()='Cart']";
    }

    async addproducttocart(productname){
        const products= this.page.locator(this.productList);
        const count= await products.count();    
       for(const product of products){
        const prod= await product.textContent();
        if(prod.included(productname)){
            await product.click();
            await this.page.waitForSelector(this.addToCartButton);

            this.page.on('dialog', async(dialog)=>{
                if(dialog.message().includes('added')){
                console.log(dialog.message());
                await dialog.accept();
                }
            });
            await this.page.locator(this.addToCartButton).click();
            await this.page.waitForTimeout(3000);
            break;
        }
        }
    }

    async gotoCart(){
        await this.page.locator(this.cart).click();
    }
}
         