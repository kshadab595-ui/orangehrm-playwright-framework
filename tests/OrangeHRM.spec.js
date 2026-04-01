import { test } from '../Fixtures/pageFixture';
import { request as requestFactory } from '@playwright/test';
import {createEmployee,generateLeaveDates,getTimesheetData,generateUniqueEmployeeData, loginData} from '../Helpers';

test('OrangeHRM login @mobile', async ({ pm }) => {

  await pm.navigationPage.openProfileMenu();

  await pm.navigationPage.logout();

  await pm.loginPage.verifyLoginPageLoaded();

  await pm.loginPage.login(loginData.invalidUser.username, loginData.invalidUser.password);

  await pm.loginPage.verifyInvalidLogin();

  await pm.loginPage.clearFields();

  await pm.loginPage.login(loginData.validUser.username, loginData.validUser.password);
});


test('OrangeHRM Navigation', async ({ pm }) => {

  await pm.dashboardPage.verifyDashboardLoaded();

  await pm.dashboardPage.verifyLayout();

  const menuItems = ['PIM', 'Admin', 'Leave', 'Time'];

  for (const item of menuItems) {
    await pm.dashboardPage.navigateToMenu(item);
  }
});


test('OrangeHRM Add Employee', async ({ page, pm }) => {

  await pm.pimPage.openPIM();

  await pm.pimPage.verifyEmployeePage();

  const employee = generateUniqueEmployeeData();

  await createEmployee(page, requestFactory, employee.firstName, employee.lastName, employee.employeeId);

  await pm.pimPage.searchEmployee(employee.fullName);

  await pm.pimPage.verifyEmployeeExists(employee.firstName);

  await pm.pimPage.deleteEmployee();

  await pm.pimPage.searchEmployee(employee.fullName);

  await pm.pimPage.verifyEmployeeDeleted(employee.firstName);
});


test('OrangeHRM User Management', async ({ pm, page }) => {

  const employee = generateUniqueEmployeeData();

  await createEmployee(page, requestFactory, employee.firstName, employee.lastName, employee.employeeId);

  await pm.adminPage.goToAdmin();

  await pm.adminPage.clickAddUser();

  await pm.addUserPage.verifyPageLoaded();

  await pm.addUserPage.selectUserRole();

  await pm.addUserPage.selectEmployee(employee.fullName);

  await pm.addUserPage.selectStatus();

  await pm.addUserPage.enterUsername(employee.fullName);

  await pm.addUserPage.enterPassword(employee.password);

  await pm.addUserPage.saveUser();

  await pm.adminPage.searchUser(employee.fullName);

  await pm.adminPage.verifyUserExists(employee.fullName);

  await pm.adminPage.deleteUser();

  await pm.adminPage.searchUser(employee.fullName);

  await pm.adminPage.verifyUserDeleted(employee.fullName);
});


test('Orange HRM Leave Application', async ({ pm }) => {

  await pm.leavePage.goToLeave();

  await pm.leavePage.addEntitlement();

  await pm.leavePage.cancelPendingLeaves();

  const date = generateLeaveDates();

  await pm.leavePage.applyLeave(date.fromDate, date.toDate);

  await pm.leavePage.verifyLeaveApplied(date.fromDate);
});


test('Orange HRM Create and save timesheet', async ({ pm, page }) => {

  const data = getTimesheetData();

  const employee = generateUniqueEmployeeData();

  await createEmployee(page, requestFactory, employee.firstName, employee.lastName, employee.employeeId);

  await pm.timePage.goToTime();

  await pm.timePage.selectEmployee(employee.fullName);

  await pm.timePage.createTimesheetIfAvailable();

  await pm.timePage.clickEdit();

  await pm.timePage.selectProject(data.project);

  await pm.timePage.selectActivity();

  await pm.timePage.fillHours(data.hours);

  await pm.timePage.saveTimesheet();
});


test('Orange HRM Logout flow verification', async ({ pm }) => {

  await pm.navigationPage.openProfileMenu();

  await pm.navigationPage.logout();

  await pm.navigationPage.verifyLoggedOut();
});