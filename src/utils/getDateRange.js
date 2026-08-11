function getDateRange(rangeType) {
  function formatDate(date) {
    return date.toISOString().split('T')[0];
  }

  const today = new Date();
  const fromDate = new Date(today);
  today.setHours(0, 0, 0, 0);
  fromDate.setHours(0, 0, 0, 0);

  switch (rangeType) {
    case 'week':
      fromDate.setDate(today.getDate() - 6);
      break;
    case 'month':
      fromDate.setMonth(today.getMonth() - 1);
      break;
    case 'year':
      fromDate.setDate(today.getDate() - 31);
      break;
    default:
      throw new Error('Invalid range type');
  }

  return {
    toDate: formatDate(today),
    fromDate: formatDate(fromDate)
  };
}

export default getDateRange;
