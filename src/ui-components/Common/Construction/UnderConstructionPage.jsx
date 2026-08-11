import React from 'react';
import Typography from '@mui/material/Typography';
import Paper from '@mui/material/Paper';
import { Box } from '@mui/system';
import HandymanOutlinedIcon from '@mui/icons-material/HandymanOutlined';

const UnderConstructionPage = () => {
  return (
    <Paper elevation={3} style={{ padding: '20px', textAlign: 'center', paddingTop: 110, height:"500px" }}>
      <HandymanOutlinedIcon style={{ fontSize: '6rem', color: 'gray' }} fontSize="large" />
      <Box>
        <Typography sx={{color: 'gray'}} fontWeight={800} fontSize={22}>
          Under Construction
        </Typography>
      </Box>
      <Box>
        <Typography sx={{color: 'gray'}} paddingY={3} fontWeight={500} fontSize={16}>
          We are currently working on this page. Please check back later.
        </Typography>
      </Box>
    </Paper>
  );
};

export default UnderConstructionPage;
