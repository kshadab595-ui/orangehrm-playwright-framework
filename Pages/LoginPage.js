import { expect } from '@playwright/test';

export class LoginPage {

  constructor(page) {
    this.page = page;

    // Locators
    this.usernameInput = page.locator('input[name="username"]');
    this.passwordInput = page.locator('input[name="password"]');
    this.loginButton = page.locator('button[type="submit"]');
    this.errorMessage = page.locator('.oxd-alert-content-text');
  }

  // Navigate to login page
  async goto() {
    await this.page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');
  }

  // Verify login page elements
  async verifyLoginPageLoaded() {
    await expect(this.page).toHaveURL(/orangehrm/);
    await expect(this.usernameInput).toBeVisible();
    await expect(this.passwordInput).toBeVisible();
    await expect(this.loginButton).toBeVisible();
  }

  // Login action
  async login(username, password) {
    await this.usernameInput.fill(username);
    await this.passwordInput.fill(password);
    await this.loginButton.click();
  }

  // Verify invalid login message
  async verifyInvalidLogin() {
    await expect(this.errorMessage).toContainText('Invalid credentials');
  }

  // Clear fields
  async clearFields() {
    await this.usernameInput.fill('');
    await this.passwordInput.fill('');
  }

}