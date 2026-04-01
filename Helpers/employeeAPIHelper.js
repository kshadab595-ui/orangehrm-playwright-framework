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

  expect(response.ok()).toBeTruthy();
}