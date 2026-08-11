import React, { useEffect, useState } from 'react';
import { Drawer, Divider, IconButton, Typography } from '@mui/material';
import Box from '@mui/material/Box';
import PropTypes from 'prop-types';
import CloseIcon from '@mui/icons-material/Close';
import Grid from '@mui/material/Grid';
import { useTheme } from '@mui/material/styles';
import styles from './style';

const OpenDrawer = ({ open, handleClose, component, mdlHeading }) => {
  const theme = useTheme();
  const style = styles(theme);

  const handleIconClick = () => {
    handleClose();
  };

  return (
    <Drawer anchor="right" open={open} onClose={handleIconClick} sx={{
      '& .MuiBackdrop-root': {
        backgroundColor: 'rgb(0 0 0 / 8%)'
      },
      '& .MuiPaper-root.MuiDrawer-paper': {
        width: { xs: '100%', md: '70%', lg: '60%', xl: '50%' }, // Make it responsive
        maxWidth: '950px',
        padding: '2% 2% 1.5% 3%',
        display: 'flex',
        flexDirection: 'column',
        overflowY: 'unset !important'
      }
    }}>
      <Box sx={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
        <Grid
            container
            spacing={1}
            direction="row"
            justifyContent="space-between"
            alignItems="flex-start"
            wrap="wrap"
            sx={{ mb: 2 }}
        >
          <Grid item xs={10}>
             <Typography variant="h3" sx={{ fontWeight: 'bold', color: 'brand.textPrimary' }}>
                {mdlHeading}
             </Typography>
          </Grid>

          <Grid item sx={{ zIndex: 2 }}>
            <IconButton size='small' onClick={handleIconClick} sx={{ padding: '8px', borderRadius: '50%', '&:hover': { backgroundColor: 'brand.surfaceHover' } }}>
                <CloseIcon />
            </IconButton>
          </Grid>
        </Grid>
        
        <Divider sx={{ mt: -1, mb: 2, borderColor: 'brand.border' }} />
        
        <Box sx={{
            flexGrow: 1,
            overflowY: 'auto',
            paddingRight: 1,
            '&::-webkit-scrollbar': { width: '8px' },
            '&::-webkit-scrollbar-track': { backgroundColor: theme.palette.background.default, borderRadius: '10px' },
            '&::-webkit-scrollbar-thumb': { backgroundColor: '#cfcccc', borderRadius: '10px', border: `2px solid ${theme.palette.background.default}` }
        }}>
            {component}
        </Box>
      </Box>
    </Drawer>
  );
};

OpenDrawer.propTypes = {
  open: PropTypes.bool.isRequired,
  handleClose: PropTypes.func.isRequired,
  component: PropTypes.node,
  mdlwidth: PropTypes.string,
  mdlheight: PropTypes.string,
  mdlHeading: PropTypes.string
};

export default OpenDrawer;
