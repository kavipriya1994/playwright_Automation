exports.loginpagenew=
class loginpagenew{
    constructor(page){
        this.page=page;
        this.username=this.page.locator('#loginusername');
        this.password=this.page.locator('#loginpassword');
        this.loginButton=this.page.locator('button:has-text("Log in")');

    }
    async goto(url){
        await this.page.goto(url,{waitUntil: 'domcontentloaded'});
    }
    async login(username,password){
        await this.username.fill(username);
        await this.password.fill(password);
        await this.loginButton.click();

    }

}
