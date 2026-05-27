

const BasePage = require('./Base.Page');
const AISelector = require('../utils/AISelector');

class AccountServicePage extends BasePage {

	// Reusable getters with fallback selectors
	get accountsTable() {
		return AISelector.findElement([
			'[data-test="accounts-table"]',
			'#accountTable',
			'table.accounts'
		]);
	}

	get firstAccountLink() {
		return AISelector.findElement([
			'[data-test="account-link"] a',
			'table.accounts tbody tr:first-child a',
			'a.accountLink'
		]);
	}

	get openNewAccountButton() {
		return AISelector.findElement([
			'[data-test="open-new-account"]',
			'input[value="Open New Account"]',
			'button#createAccount'
		]);
	}

	get transferFundsLink() {
		return AISelector.findElement([
			'[data-test="transfer-funds"]',
			'a[href*="transfer"]',
			'a.transfer'
		]);
	}

	// Reusable getter for displayed customer name
	get customerName() {
		return AISelector.findElement([
			'[data-test="customer-name"]',
			'#leftPanel .smallText',
			'.customerName',
			'#customerProfile .name'
		]);
	}

	// Helper: open the Account Service page (path can be overridden)
	async open(path = '/parabank/overview.htm') {
		await super.open(path);
	}

	// Helper: open a specific account by account number
	async openAccount(accountNumber) {
		const selectors = [
			`//a[normalize-space()="${accountNumber}"]`,
			`a=${accountNumber}`,
			`a[data-account="${accountNumber}"]`
		];

		const accountLink = await AISelector.findElement(selectors);
		await accountLink.click();
	}

	// Helper: return the balance text for an account
	async getAccountBalance(accountNumber) {
		const selectors = [
			`//a[normalize-space()="${accountNumber}"]/ancestor::tr//td[contains(@class,'balance')]`,
			`td.balance[data-account="${accountNumber}"]`,
			`tr:has(a[data-account="${accountNumber}"]) td.balance`
		];

		const balanceEl = await AISelector.findElement(selectors);
		return (await balanceEl.getText()).trim();
	}

	// Helper: open the New Account flow
	async openNewAccount() {
		const btn = await this.openNewAccountButton;
		await btn.click();
	}

	// Helper: navigate to Transfer Funds
	async goToTransferFunds() {
		const link = await this.transferFundsLink;
		await link.click();
	}

	async getCustomerNameText() {
		const el = await this.customerName;
		return (await el.getText());
	}

}

module.exports = new AccountServicePage();
