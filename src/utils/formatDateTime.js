const formatDateTime = (dateString) => {
  if (!dateString) return '-';
  const options = {
    year: '2-digit',
    month: '2-digit',
    day: '2-digit',
    hour: 'numeric',
    minute: 'numeric',
    hour12: true,
    timeZone: 'UTC'
  };
  const formattedDateTime = new Date(dateString).toLocaleString('en-GB', options);
  return formattedDateTime;
};

export default formatDateTime;

export const formatDateWithTime = (dateString) => {
  if (!dateString) {
    return ""; // Return fallback for null or undefined
  }

  const date = new Date(dateString);

  if (isNaN(date.getTime())) {
    return "";
  }

  const options = {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
    hour12: true, // 12-hour clock format with AM/PM
  };

  return new Intl.DateTimeFormat('en-GB', options)
    .format(date)
    .replace(',', '')
    .replace(' ', ' -');
};

export const formatTimeOnly = (dateString) => {
  if (!dateString) {
    return ""; // Return fallback for null or undefined
  }

  const date = new Date(dateString);

  if (isNaN(date.getTime())) {
    return "";
  }

  const options = {
    hour: 'numeric',
    minute: '2-digit',
    hour12: true, // 12-hour clock format with AM/PM
  };

  return new Intl.DateTimeFormat('en-GB', options)
    .format(date);
};

// export const formatDateTime = (dateString) => {
//   if (!dateString) {
//     return "-"; // Return fallback for null or undefined
//   }

//   const date = new Date(dateString);

//   if (isNaN(date.getTime())) {
//     return "";
//   }

//   const options = {
//     day: '2-digit',
//     month: 'short',
//     year: 'numeric',
//   };

//   return new Intl.DateTimeFormat('en-GB', options)
//     .format(date)
//     .replace(',', '')
//     .replace(' ', ' ');
// };

export const formatDate = (dateString) => {
  if (!dateString) return '-';
  const date = new Date(dateString);
  if (isNaN(date.getTime())) return '-';
  const day = date.getDate();
  const monthNames = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const month = monthNames[date.getMonth()];
  const year = date.getFullYear();
  return `${day}-${month}-${year}`;
};
