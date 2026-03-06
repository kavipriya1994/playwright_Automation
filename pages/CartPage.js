exports.cartPage=
class CartPage{
    construvtor(page){
        this.page=page;
        this.noOfProduct="//tbody[@id='tbodyid']//td[2]";

    }
    async checkProductIncart(productName){
        const productincart=await this.page.locator(this.noOfProduct);
        for(const produ of productincart){
            const name= await produ.textContent();
            console.log(name);
            if(name.includes(productName)){
                return true;
            }   
        }
        return false;


}
}
