import { expect } from '@playwright/test';

export class DashboardPage {

  constructor(page) {
    this.page = page;

    // Locators
    this.dashboardHeader = page.getByRole('heading', { name: 'Dashboard' });
    this.dashboardText = page.locator('.oxd-text.oxd-text--h6');
    this.sidebar = page.locator('.oxd-sidepanel');
    this.userDropdown = page.locator('.oxd-userdropdown-name');
  }

  // Verify dashboard loaded
  async verifyDashboardLoaded() {
    await expect(this.dashboardText).toContainText('Dashboard');
    await expect(this.dashboardHeader).toBeVisible();
  }

  // Verify layout elements
  async verifyLayout() {
    await expect(this.sidebar).toBeVisible();
    await expect(this.userDropdown).toBeVisible();
  }

  // Navigate to any menu item
  async navigateToMenu(menuName) {
    await this.page.getByRole('link', { name: menuName }).click();
    await expect(
      this.page.getByRole('heading', { name: menuName, exact: true })
    ).toBeVisible();
  }

}