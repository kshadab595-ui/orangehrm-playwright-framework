import { expect } from '@playwright/test';

export class PimPage {

  constructor(page) {
    this.page = page;

    // Navigation
    this.pimMenu = page.getByRole('link', { name: 'PIM' });

    // Employee list
    this.employeeHeading = page.locator('.oxd-text.oxd-text--h5');
    this.addButton = page.getByRole('button', { name: 'Add' });

    // Add employee form
    this.formTitle = page.locator('.oxd-text.orangehrm-main-title');
    this.firstNameInput = page.getByPlaceholder('First Name');
    this.lastNameInput = page.getByPlaceholder('Last Name');
    this.employeeIdInput = page.locator('input.oxd-input').nth(4);
    this.saveButton = page.getByRole('button', { name: 'Save' });

    // Personal details
    this.employeeNameHeader = page.locator('.orangehrm-edit-employee-name');

    // Search
    this.employeeSearch = page.getByPlaceholder('Type for hints...').first();
    this.searchButton = page.getByRole('button', { name: 'Search' });

    // Table
    this.tableBody = page.locator('.oxd-table-body');
    this.employeeCheckbox = page.locator('.oxd-checkbox-input').nth(1);

    // Delete
    this.deleteButton = page.getByRole('button', { name: 'Delete Selected' });
    this.confirmDelete = page.getByRole('button', { name: 'Yes, Delete' });
  }
  
  // Navigate to PIM module
  async openPIM() {
    await this.pimMenu.click();
    await expect(this.page).toHaveURL(/pim/);
  }

  // Verify Employee page is loaded
  async verifyEmployeePage() {
    await expect(this.employeeHeading).toBeVisible();
    await expect(this.addButton).toBeVisible();
  }

  // Generate unique employee data
  async generateUniqueEmployeeData() {
    const firstName = `Auto${Date.now()}`;
    const lastName = 'Test';
    const employeeId = `EMP${Date.now().toString().slice(-7)}`;
    const fullName = `${firstName} ${lastName}`;
    const password = 'Password123!';

    console.log(employeeId,fullName);
    return { firstName, lastName, employeeId, fullName, password };
  }

  // Add new employee through UI
  async clickAddEmployee() {
    await this.addButton.click();
    await expect(this.formTitle).toBeVisible();
  }

  // Fill employee form
  async fillEmployeeForm(firstName, lastName, employeeId) {
    await this.firstNameInput.fill(firstName);
    await this.lastNameInput.fill(lastName);
    await this.employeeIdInput.fill(employeeId);
  }

  // Save employee
  async saveEmployee() {
    await this.saveButton.click();
  }

  // Verify employee is created
  async verifyEmployeeCreated(firstName) {
    await expect(this.page).toHaveURL(/viewPersonalDetails/);
    await expect(this.employeeNameHeader).toContainText(firstName);
  }

  // Search employee by full name
  async searchEmployee(fullName) {
    await this.employeeSearch.fill(fullName);
    await this.searchButton.click();
  }

  // Verify employee exists in table
  async verifyEmployeeExists(firstName) {
    await expect(this.tableBody).toContainText(firstName);
  }

  // Delete employee
  async deleteEmployee() {
    await this.employeeCheckbox.click();
    await this.deleteButton.click();
    await this.confirmDelete.click();
    await expect(this.page.locator('.oxd-toast-content')).toContainText('Successfully Deleted');
  }

  // Verify employee is deleted
  async verifyEmployeeDeleted(firstName) {
    await expect(this.tableBody).not.toContainText(firstName);
  }

}