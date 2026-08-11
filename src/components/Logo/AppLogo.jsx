// project imports
import { Box } from '@mui/material';
import Logo from '../../assets/images/config_ui_logo.png';
// ==============================|| MAIN LOGO ||============================== //

const AppLogo = () => {
  return (
    <Box pt={1}>
      <img src={Logo} alt="config-ui" style={{ width: '180px', height: '45px', paddingRight: '20px', objectFit: 'contain', filter: 'grayscale(50%)' }} />
    </Box>
  );
};

export default AppLogo;
