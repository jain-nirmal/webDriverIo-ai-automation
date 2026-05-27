
const BasePage = require('./Base.Page');
const AISelector = require('../utils/AISelector');

class LoginPage extends BasePage {


    get usernameInput() { 
        return AISelector.findElement([
            '#customer.username', 
            '#username', 'input[name="username"]']);
    
    }      

    get passwordInput() { 
        return AISelector.findElement([
            '#customer.password', 
            '#password', 'input[name="password"]']);
    }
    get loginButton() { return AISelector.findElement([
            '[value="Log In"]', 
            '#login', 'button[type="submit"]']) }

    async login(username, password) {
        const usernameInput = await this.usernameInput;
        const passwordInput = await this.passwordInput;
        const loginButton = await this.loginButton;

        const user = (username || '').trim();
        const pass = (password || '').trim();

        await usernameInput.setValue(user);
        await passwordInput.setValue(pass);

        await loginButton.click();
    }

    async open() {
        await super.open('/parabank/index.htm');
    }   


}
 
module.exports = new LoginPage();