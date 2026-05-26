const page = require('./Base.Page');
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
        await this.usernameInput.setValue(username);
        await this.passwordInput.setValue(password);
        await this.loginButton.click();
    }

    async open() {
        await super.open('/parabank/index.htm');
    }   


}