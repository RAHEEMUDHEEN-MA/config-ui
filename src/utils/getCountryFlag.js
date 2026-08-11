import commonFlag from 'assets/images/commonFlag.svg';

export const FlagResolution = {
  PX100: 'png100px',
  PX500: 'png500px',
  PX1000: 'png1000px'
  // Add more resolutions if needed
};
export function getCountryFlagUrl(countryCode, resolution) {

  // Base URL where flag images are hosted
  //   const sizes = ['png1000px', 'png100px', 'png250px'];

  const baseUrl = ``;
  // Construct the URL for the flag image
  let flagUrl;
  if (countryCode) {
    flagUrl = `${baseUrl}/${resolution}/${countryCode?.toLowerCase()}.png`;
  } else {
    flagUrl = commonFlag;
  }

  return flagUrl;
}

export function getCarrierImageUrl(carrierId) {
  const baseUrl = '';
  const flagUrl = `${baseUrl}/${carrierId}.png`;
  return flagUrl;
}
