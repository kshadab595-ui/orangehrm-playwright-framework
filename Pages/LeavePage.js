import { expect } from '@playwright/test';

export class LeavePage {
  constructor(page) {
    this.page = page;

    //Navigation
    this.leaveMenu = page.getByRole('link', { name: 'Leave' });

    //Tabs
    this.entitlementsTab = page.getByText('Entitlements');
    this.myLeaveTab = page.getByRole('link', { name: 'My Leave' });
    this.applyTab = page.getByRole('link', { name: 'Apply' });

    //Entitlements
    this.addEntitlementOption = page.locator(".oxd-topbar-body-nav-tab-link").first();
    this.multipleEmployeeRadio = page.locator(".oxd-radio-input").last();
    this.leaveTypeDropdown = page.locator(".oxd-select-text-input").nth(2);
    this.entitlementInput = page.locator(".oxd-input--active").last();
    this.saveButton = page.getByRole('button', { name: 'Save' });
    this.confirmButton = page.getByRole('button', { name: 'Confirm' });

    //My Leave
      this.pendingRows = page.getByRole('button', { name: 'Cancel' });

    //Apply Leave
    this.applyForm = page.locator(".oxd-input-field-required").nth(0);
    this.leaveTypeApplyDropdown = page.locator(".oxd-select-text--active");
    this.dateInputs = page.locator("input[placeholder='yyyy-dd-mm']");
    this.commentBox = page.locator("textarea.oxd-textarea");
    this.applyButton = page.getByRole('button', { name: 'Apply' });
  }

  //Navigate to Leave module
  async goToLeave() {
    await this.leaveMenu.click();

    // Verify URL contains 'leave' to ensure navigation is successful
    await expect(this.page).toHaveURL(/leave/);
  }

  //Add entitlement so user has leave balance
  async addEntitlement() {
    // Open Entitlements tab
    await this.entitlementsTab.click();

    // Click "Add Entitlement" option
    await this.addEntitlementOption.click();

    // Select "Multiple Employees"
    await this.multipleEmployeeRadio.check();

    // Select Leave Type (Personal)
    await this.leaveTypeDropdown.click();
    await this.page.getByRole('option', { name: /CAN - Personal/i }).click();

    // Enter entitlement value
    await this.entitlementInput.fill("100");

    // Wait for backend calls to complete (stability)
    await this.page.waitForLoadState('networkidle');

    // Save entitlement
    await this.saveButton.click();

    // Confirm popup
    await this.confirmButton.click();

    // Verify success message
    await expect(this.page.getByText(/Entitlement Added/i)).toBeVisible();
  }

  //Cancel existing pending leaves (avoid overlap)
  async cancelPendingLeaves() {
    // Navigate to My Leave tab
    await this.myLeaveTab.click();

    // Wait for table data to load
    await this.page.waitForLoadState('networkidle');

    // Count pending rows
    const count = await this.pendingRows.count();

    // Loop through each pending leave and cancel
    if (count > 0) {
      for (let i = 0; i < count; i++) {
        const row = this.pendingRows.nth(i);
        // Wait for any ongoing network activity before clicking
        await this.page.waitForLoadState('networkidle');
        // Click Cancel button inside row
        await row.click();
        // Verify cancellation success message
        await expect(this.page.locator('.oxd-toast').getByText(/Successfully Updated/i)).toBeVisible();
        await expect(this.page.locator('.oxd-table')).toBeVisible();
      }
    }
  }

  //Apply leave
  async applyLeave(fromDate, toDate) {
    // Navigate to Apply tab
    await this.applyTab.click();

    // Verify form is visible
    await expect(this.applyForm).toBeVisible();

    // Select Leave Type
    await this.leaveTypeApplyDropdown.click();
    await this.page.getByRole('option', { name: /CAN - Personal/i }).click();

    // Fill From Date
    await this.dateInputs.nth(0).fill(fromDate);

    // Clear and Fill To Date
    await this.dateInputs.nth(1).clear();
    await this.dateInputs.nth(1).fill(toDate);

    // Enter comment
    await this.commentBox.fill("Automated leave request");

    // Submit leave request
    await this.applyButton.click();

    // Verify success message
    await expect(this.page.getByText(/Successfully Saved/i)).toBeVisible();
  }

  //Verify leave appears in history
  async verifyLeaveApplied(fromDateFormatted) {
    // Navigate to My Leave
    await this.myLeaveTab.click();

    // Wait for table to load
    await this.page.waitForLoadState('networkidle');

    // Locate row with matching date + Pending status
    const leaveRow = this.page.locator('.oxd-table-row', {
      hasText: fromDateFormatted
    }).filter({ hasText: 'Pending Approval' });

    // Verify it is visible
    await expect(leaveRow).toBeVisible();
  }
}