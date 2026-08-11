const formatLablelUpper = (text) => {
  const formattedText = text.replace(/_/g, ' ');
  const upperCase = formattedText.toUpperCase();
  return upperCase;
};

export default formatLablelUpper;
