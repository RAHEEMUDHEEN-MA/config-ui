// ==============================|| THEME CONFIG  ||============================== //

const config = {
  // eslint-disable-next-line no-console
  // debug: console.log('process.env:', process.env),
  defaultPath: '/dashboard',
  fontFamily: `Inter`,
  i18n: 'en',
  miniDrawer: false,
  container: true,
  mode: 'light',
  presetColor: 'default',
  themeDirection: 'ltr',
  env: process.env.REACT_APP_ENV,
  backendIp: process.env.REACT_APP_API_ENDPOINT_AUTH,
};

export default config;
export const drawerWidth = 260;

export const twitterColor = '#1DA1F2';
export const facebookColor = '#3b5998';
export const linkedInColor = '#0e76a8';
