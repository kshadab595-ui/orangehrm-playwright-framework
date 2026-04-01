import { expect } from '@playwright/test';

export class TimePage {
  constructor(page) {
    this.page = page;

    // Navigation
    this.timeMenu = page.getByRole('link', { name: 'Time' });

    // Employee selection
    this.employeeInput = page.getByPlaceholder('Type for hints...');
    this.viewButton = page.getByRole('button', { name: 'View' }).first();

    // Timesheet actions
    this.createTimesheetBtn = page.getByRole('button', { name: 'Create Timesheet' });
    this.editButton = page.getByRole('button', { name: 'Edit' });

    // Project and activity
    this.projectInput = page.getByPlaceholder('Type for hints...');
    this.activityDropdown = page.locator('.oxd-select-text--after');

    // Hours and save
    this.hourInputs = page.locator('.oxd-input');
    this.saveButton = page.getByRole('button', { name: 'Save' });
  }

  // Navigate to Time module
  async goToTime() {
    await this.timeMenu.click();

    // Verify user landed on Time page
    await expect(this.page).toHaveURL(/time/);
  }

  // Select employee using auto-suggest
  async selectEmployee(employeeName) {
    // Start listening to API before typing
    const responsePromise = this.page.waitForResponse(response =>
      response.url().includes('/api/') && response.status() === 200
    );

    // Type employee name
    await this.employeeInput.fill(employeeName);

    // Wait for backend response
    await responsePromise;

    // Select employee from dropdown
     await this.page.getByRole('option', { name: new RegExp(employeeName, 'i') }).click();

    // Click View to load timesheet
    await this.viewButton.click();
  }

  // Click Create Timesheet if button appears
  async createTimesheetIfAvailable() {
    try {
      // Wait briefly for button to appear
      await this.createTimesheetBtn.waitFor({ state: 'visible', timeout: 3000 });

      // Click if visible
      await this.createTimesheetBtn.click();
    } catch {
      // Continue if button not present
      console.log('Create Timesheet button not present, proceeding...');
    }
  }

  // Open timesheet in edit mode
  async clickEdit() {
    await this.editButton.click();
  }

  // Select project from auto-suggest
  async selectProject(projectName) {
    // Type project name
    await this.projectInput.fill(projectName);

    // Wait for suggestions to load
    await this.page.waitForLoadState('networkidle');

    // Select project option
    await this.page.getByRole('option', { name: new RegExp(projectName, 'i') }).click();
  }

  // Select activity from dropdown
  async selectActivity() {
    // Open dropdown
    await this.activityDropdown.click();

    // Choose Administration activity
    await this.page.getByRole('option', { name: 'Administration' }).click();
  }

  // Fill all hour fields with same value
  async fillHours(value) {
    // Count number of input fields
    const count = await this.hourInputs.count();

    // Loop through each input and fill hours
    for (let i = 0; i < count; i++) {
      await this.hourInputs.nth(i).fill(value);
    }
  }

  // Save timesheet
  async saveTimesheet() {
    await this.saveButton.click();

    // Verify success message
    await expect(this.page.getByText(/Successfully Saved/i)).toBeVisible();
  }
}