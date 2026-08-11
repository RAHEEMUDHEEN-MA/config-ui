import React from 'react';
import { Box, Typography } from '@mui/material';

const Loader = () => {
    return (
        <Box
            sx={{
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'center',
                alignItems: 'center',
                height: '100%',
                width: '100%',
                minHeight: '200px',
                padding: '20px',
                marginTop: '100px',
                marginBottom: 'auto'
            }}
        >
            {/* <CircularProgress size={30} thickness={4} sx={{ color: '#00008097' }} /> */}
            <Typography
                variant="body1"
                sx={{
                    marginTop: 2,
                    color: '#6E6E6E',
                    fontWeight: 500
                }}
            >
                Loading...
            </Typography>
        </Box>
    );
};

export default Loader;
