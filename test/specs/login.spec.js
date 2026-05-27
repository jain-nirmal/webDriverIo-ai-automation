const LoginPage = require('../pages/login.page');
const AccountServicePage = require('../pages/accountService.page');
const loginData = require('../data/login.data.json');

describe('Parabank - Login', () => {

    it('should login successfully and validate the customer name', async () => {
        const creds = loginData.validLogins[0];

        await LoginPage.open();
        await LoginPage.login(creds.username, creds.password);

        // Wait for customer name to appear
        const nameText = await AccountServicePage.getCustomerNameText();
        console.log('Customer Name Text:', nameText);

        // Assert the customer name contains the username used to login

        console.log('creds.firstname:', creds.firstname );
        expect(nameText).toContain(creds.firstname);
    });

});
