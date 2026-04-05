import { expect } from '@playwright/test';

export async function createEmployee(page, request, firstName, lastName, employeeId) {

  const cookies = await page.context().cookies();

  const apiContext = await request.newContext({
    baseURL: 'https://opensource-demo.orangehrmlive.com',
    extraHTTPHeaders: {
      Cookie: cookies.map(c => `${c.name}=${c.value}`).join('; ')
    }
  });

  const response = await apiContext.post('/web/index.php/api/v2/pim/employees', {
    data: { firstName, lastName, employeeId }
  });

  const status = response.status();
  const responseBody = await response.text();

  // Debug logs (only when DEBUG=1)
  if (process.env.DEBUG) {
    console.log('[DEBUG] Create Employee Request:', {
      firstName,
      lastName,
      employeeId
    });

    console.log('[DEBUG] API RESPONSE:', status, responseBody);
  }

  // Log only on failure
  if (!response.ok()) {
    console.error('Employee creation failed!');
    console.error('Status:', status);
    console.error('Response:', responseBody);
  }

  expect(response.ok()).toBeTruthy();
}