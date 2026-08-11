import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';



// material-ui
import { Grid } from '@mui/material';

// project import
import AuthLogin from './auth-forms/AuthLogin';
import AuthWrapper from './AuthWrapper';

// ================================|| LOGIN ||================================ //

const Login = () => {
  const location = useLocation();

  useEffect(() => {
    const searchParams = new URLSearchParams(location.search);
    const redirectTo = searchParams.get('redirect_to');
    if (redirectTo) {
      localStorage.setItem('redirect_to', redirectTo);
    } else {
      localStorage.removeItem('redirect_to');
    }
  }, [location.search]);

  return (
    <AuthWrapper>
      <Grid container spacing={3}>

        <Grid item xs={12}>
          <AuthLogin />
        </Grid>
      </Grid>
    </AuthWrapper>
  );
};

export default Login;
