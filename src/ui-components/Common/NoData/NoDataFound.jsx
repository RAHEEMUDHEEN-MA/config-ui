import React from 'react';
import Typography from '@mui/material/Typography';
import { Box } from '@mui/system';
import emptyBox from '../../../assets/images/icons/empty-box.png';

const NOdataFound = () => {
  return (
    <Box sx={{
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "center",
      textAlign: 'center',
      width: '100%'
    }}>
      <img
        alt="No Data Found"
        height={100}
        src={emptyBox}
        style={{ opacity: 0.8, filter: 'grayscale(80%)', marginBottom: '24px' }}
      />
      <Typography fontWeight={500} fontSize={16} sx={{ color: '#94a3b8' }}>
        No Data Found!
      </Typography>
      <Typography variant="body2" sx={{ color: '#cbd5e1', mt: 1 }}>
        There is nothing here to display at the moment.
      </Typography>
    </Box>
  );
};

export default NOdataFound;
