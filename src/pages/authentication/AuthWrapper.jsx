import PropTypes from 'prop-types';

// material-ui
import { Box, Grid, Stack } from '@mui/material';

// project import
import AuthCard from './AuthCard';
import Logo from 'components/Logo';
import AuthFooter from 'components/cards/AuthFooter';

// assets

// ==============================|| AUTHENTICATION - WRAPPER ||============================== //

const AuthWrapper = ({ children }) => (
  <Box sx={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', bgcolor: 'grey.50' }}>
    <Grid
      container
      direction="column"
      justifyContent="center"
      sx={{
        minHeight: '100vh',
        zIndex: 1
      }}
    >
      <Grid item xs sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', flexGrow: 1 }}>
        <Box sx={{ width: '100%', maxWidth: 440 }}>
          <AuthCard>
            <Stack spacing={3} sx={{ mb: 3, alignItems: 'center' }}>
              <Logo />
            </Stack>
            {children}
          </AuthCard>
        </Box>
      </Grid>
      <Grid item xs={12} sx={{ p: 2 }}>
        <AuthFooter />
      </Grid>
    </Grid>
  </Box>
);

AuthWrapper.propTypes = {
  children: PropTypes.node
};

export default AuthWrapper;
