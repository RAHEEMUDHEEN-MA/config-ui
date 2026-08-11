import React from 'react';
import Typography from '@mui/material/Typography';
import Paper from '@mui/material/Paper';
import { Box } from '@mui/system';
// import LoadingAnimation from '../../../assets/images/icons/loadingAnimation';
// import FilePresentIcon from '@mui/icons-material/FilePresent';
// import Lottie from 'lottie-react';
// import { loadingGIf } from "../LoadingData/";

const Loading = () => {
  return (
    <Paper elevation={3} style={{ padding: '20px', textAlign: 'center', paddingTop: 30, }}>
      {/* <FilePresentIcon style={{ fontSize: '7rem', color: '#AAAAAA' }} fontSize="large" /> */}

      <Box sx={{ height: '260px',display:"flex", flexDirection:"column",alignItem:"center",marginTop:"10%"}}>
        {/* <img alt="loading GIF" height={80} src={loadingGIf} /> */}
        {/* <Lottie style={{ position: 'relative' }} animationData={LoadingAnimation} /> */}
        <Box>
          <Typography sx={{paddingLeft:"10px"}} fontWeight={700} fontSize={18} style={{ color: '#AAAAAA' }}>
           Loading..
          </Typography>
        </Box>
      </Box>
    </Paper>
  );
};

export default Loading;
