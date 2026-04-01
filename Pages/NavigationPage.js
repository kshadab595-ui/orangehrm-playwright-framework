import { expect } from '@playwright/test';

export class NavigationPage {
  constructor(page) {
    this.page = page;

    // Top-right user profile dropdown
    this.profileDropdown = page.locator('.oxd-userdropdown-tab');

    // Logout option inside dropdown
    this.logoutOption = page.getByRole('menuitem', { name: 'Logout' });

    // Login page fields for verification after logout
    this.usernameInput = page.getByPlaceholder('Username');
    this.passwordInput = page.getByPlaceholder('Password');
  }

  // Open user profile dropdown
  async openProfileMenu() {
    // Click on profile icon to reveal dropdown
    await this.profileDropdown.click();
  }

  // Perform logout action
  async logout() {
    // Click logout option
    await this.logoutOption.click();

    // Verify user is redirected to login page
    await expect(this.page).toHaveURL(/login/);
  }

  // Verify login page is visible after logout
  async verifyLoggedOut() {
    // Check username field is visible
    await expect(this.usernameInput).toBeVisible();

    // Check password field is visible
    await expect(this.passwordInput).toBeVisible();
  }
}