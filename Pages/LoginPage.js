import { expect } from '@playwright/test';
import { BasePage } from './BasePage';

export class LoginPage extends BasePage {

  constructor(page) {
    super(page);

    this.usernameInput = page.locator('input[name="username"]');
    this.passwordInput = page.locator('input[name="password"]');
    this.loginButton = page.locator('button[type="submit"]');
    this.errorMessage = page.locator('.oxd-alert-content-text');
  }

  async goto() {
    await this.gotoWithRetry('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');
  }

  async verifyLoginPageLoaded() {
    await expect(this.page).toHaveURL(/auth\/login/);
    await expect(this.usernameInput).toBeVisible();
    await expect(this.passwordInput).toBeVisible();
    await expect(this.loginButton).toBeVisible();
  }

  async login(username, password) {
    await this.usernameInput.fill(username);
    await this.passwordInput.fill(password);
    await this.loginButton.click();
  }

  async verifyInvalidLogin() {
    await expect(this.errorMessage).toContainText('Invalid credentials');
  }

  async clearFields() {
    await this.usernameInput.fill('');
    await this.passwordInput.fill('');
  }
}