import { expect } from '@playwright/test';

export class AddUserPage {
  constructor(page) {
    this.page = page;

    // Locators
    this.header = page.getByText('Add User', { exact: true });

    this.userRoleDropdown = page.locator('.oxd-select-text').nth(0);
    this.statusDropdown = page.locator('.oxd-select-text').nth(1);

    this.employeeInput = page.getByPlaceholder('Type for hints...');

    this.usernameInput = page.locator('input.oxd-input').nth(1);

    this.passwordInput = page.locator('input[type="password"]').nth(0);
    this.confirmPasswordInput = page.locator('input[type="password"]').nth(1);

    this.saveButton = page.getByRole('button', { name: 'Save' });
  }

  // Verify Add User page loaded
  async verifyPageLoaded() {
    await expect(this.header).toBeVisible();
  }

  // Select user role (Admin)
  async selectUserRole() {
    await this.userRoleDropdown.click();
    await this.page.getByRole('option', { name: 'Admin' }).click();
  }

  // Select employee from auto-suggest
  async selectEmployee(username) {
    // Start waiting for API before typing
    const responsePromise = this.page.waitForResponse(response =>
      response.url().includes('/api/') && response.status() === 200
    );

    // Type employee name
    await this.employeeInput.fill(username);

    // Wait for API response
    await responsePromise;

    // Select employee from suggestions
    await this.page.getByRole('option', { name: new RegExp(username, 'i') }).click();
  }

  // Select status (Enabled)
  async selectStatus() {
    await this.statusDropdown.click();
    await this.page.getByRole('option', { name: 'Enabled' }).click();
  }

  // Fill username
  async enterUsername(username) {
    await this.usernameInput.fill(username);
  }

  // Fill password
  async enterPassword(password) {
    await this.passwordInput.fill(password);
    await this.confirmPasswordInput.fill(password);
  }

  // Click Save
  async saveUser() {
    await Promise.all([
      this.page.waitForURL(/viewSystemUsers/),
      this.saveButton.click()
    ]);
  }
}