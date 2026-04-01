export function generateUniqueEmployeeData() {
    const firstName = `Auto${Date.now()}`;
    const lastName = 'Test';
    const employeeId = `EMP${Date.now().toString().slice(-7)}`;
    const fullName = `${firstName} ${lastName}`;
    const password = 'Password123!';

    console.log(employeeId,fullName);
    return { firstName, lastName, employeeId, fullName, password };
  }