import React, { useEffect } from 'react';
import { Box, Typography, Paper, Grid, Button } from '@mui/material';
import { useTheme } from '@mui/material/styles';
import styles from './style';
import Lottie from 'lottie-react';
import financialreportIcon from 'assets/jsonFiles/financial-report.json';

const Configuration = ({ url, type }) => {
  const theme = useTheme();
  const style = styles(theme);

  useEffect(() => {
    if (typeof url === 'string' && url.startsWith('http')) {
      const link = document.createElement('a');
      link.href = url;
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    }
  }, [url]);

  const handleUrl = () => {
    if (typeof url === 'string' && url.startsWith('http')) {
      const link = document.createElement('a');
      link.href = url;
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    }
  };

  return (
    <Paper elevation={3} style={{ padding: '20px 30px 70px 30px', textAlign: 'center' }}>
      <Box sx={style.cusRfqOnboardingTopBox}>
        <Grid item xs={4} sm={4} md={4} lg={4} xl={4} sx={{ display: 'flex', justifyContent: 'center' }}>
          <Lottie
            className="Lottie"
            animationData={financialreportIcon}
            style={{
              height: '50%',
              width: '50%',
              mixBlendMode: 'multiply'
            }}
            autoplay={true}
            loop
          />
        </Grid>

        <Typography sx={{ textAlign: 'center', fontSize: '16px', marginBottom: '20px' }}>
          Use <span style={{ fontWeight: 'bold' }}>&quot;Proceed to {type}&quot;</span> to explore detailed information.
        </Typography>

        <Button sx={style.cmnDrawerButton2} onClick={handleUrl}>
          <Typography sx={style.customsViewDetTypo}>Proceed to {type}</Typography>
        </Button>
      </Box>
    </Paper>
  );
};

export default Configuration;
