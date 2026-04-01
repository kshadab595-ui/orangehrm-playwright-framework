import { test as base } from '@playwright/test';
import { PageManager } from '../pages/PageManager';

export const test = base.extend({
  pm: async ({ page }, use) => {

    const pm = new PageManager(page);

    // Always start fresh
    await pm.loginPage.goto();

    // Always login before test
    await pm.loginPage.login('Admin', 'admin123');

    await use(pm);
  }
});