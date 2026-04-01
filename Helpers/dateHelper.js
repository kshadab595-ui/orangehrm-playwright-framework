export function generateLeaveDates() {
  const today = new Date();

  const from = new Date(today);
  from.setDate(today.getDate() + 2);

  const to = new Date(today);
  to.setDate(today.getDate() + 4);

  const format = (date, pattern) => {
    const map = {
      yyyy: date.getFullYear(),
      mm: String(date.getMonth() + 1).padStart(2, '0'),
      dd: String(date.getDate()).padStart(2, '0')
    };

    return pattern
      .replace('yyyy', map.yyyy)
      .replace('mm', map.mm)
      .replace('dd', map.dd);
  };

  return {
    fromDate: format(from, 'yyyy-mm-dd'),
    toDate: format(to, 'yyyy-mm-dd'),
    verifyDate: format(from, 'yyyy-dd-mm')
  };
}