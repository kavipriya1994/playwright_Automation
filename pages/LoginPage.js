exports.LoginPage= 
class LoginPage {
    constructor(page) {
        this.page=page;
        this.usernameInput= page.locator('#username');
        this.passwordInput= page.locator('#password');
        this.loginButton= page.locator('button:has-text("Log In")');
    }
    async goto(){
        await this.page.goto('https://example.com/login');  
    }
    async login(username, password){
        await this.usernameInput.fill(loginData[index].username);
        await this.passwordInput.fill(password);
        await this.loginButton.click(); 
        
    }
}


