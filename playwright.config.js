import { defineConfig, devices } from '@playwright/test'; 

export default defineConfig({
  testDir: './tests',
  timeout: 60 * 1000,
   retries: 1,

  expect: {
    timeout: 60 * 1000,
  },

  reporter: 'html',

  projects: [
    {
      name: 'desktop',
      use: {
        browserName: 'chromium',
        headless: false,
        screenshot: 'only-on-failure',
        trace: 'retain-on-failure',
        baseURL: 'https://opensource-demo.orangehrmlive.com',
      }
    },
    {
  name: 'mobile',
  use: {
    browserName: 'chromium',
        headless: false,
        screenshot: 'only-on-failure',
        trace: 'retain-on-failure',
        baseURL: 'https://opensource-demo.orangehrmlive.com',
    ...devices['iPhone 13'],
  },
  grep: /@mobile/,
    }
  ],
});