function getLast7Days() {
  const today = new Date();
  const dates = [];

  for (let i = 6; i >= 0; i--) {
    const date = new Date(today);
    date.setDate(today.getDate() - i);
    const formattedDate = date.toISOString().split('T')[0]; 
    dates.push(formattedDate);
  }

  return dates;
}

  export default getLast7Days;
