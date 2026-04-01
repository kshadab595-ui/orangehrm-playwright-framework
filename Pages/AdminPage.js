import { expect } from '@playwright/test';

export class AdminPage {
  constructor(page) {
    this.page = page;

    // Locators
    this.adminMenu = page.getByRole('link', { name: 'Admin' });
    this.systemUsersHeader = page.getByText('System Users', { exact: true });
    this.addButton = page.getByRole('button', { name: 'Add' });

    this.searchUsernameInput = page.locator('input.oxd-input').nth(1);
    this.searchButton = page.getByRole('button', { name: 'Search' });

    this.tableBody = page.locator('.oxd-table-body');

    this.checkbox = page.locator('.oxd-checkbox-input').first();
    this.deleteButton = page.getByRole('button', { name: 'Delete Selected' });
    this.confirmDelete = page.getByRole('button', { name: 'Yes, Delete' });
  }

  // Navigate to Admin module
  async goToAdmin() {
    await this.adminMenu.click();

    // Verify Admin page is loaded
    await expect(this.page).toHaveURL(/admin/);
    await expect(this.systemUsersHeader).toBeVisible();
  }

  // Click Add User button
  async clickAddUser() {
    await this.addButton.click();
  }

  // Search user by username
  async searchUser(username) {
    // Enter username
    await this.searchUsernameInput.fill(username);

    // Click search
    await this.searchButton.click();
  }

  // Verify user exists in table
  async verifyUserExists(username) {
    await expect(this.tableBody).toContainText(username);
  }

  // Verify user does NOT exist
  async verifyUserDeleted(username) {
    await expect(this.tableBody).not.toContainText(username);
  }

  // Delete user
  async deleteUser() {
    // Select first checkbox
    await this.checkbox.check();

    // Click delete
    await this.deleteButton.click();

    // Confirm deletion
    await this.confirmDelete.click();
  }
}