import React from 'react';
import { Modal, Divider, IconButton, Typography } from '@mui/material';
import Box from '@mui/material/Box';
import PropTypes from 'prop-types';
import CloseIcon from '@mui/icons-material/Close';
import Grid from '@mui/material/Grid';
import { useTheme } from '@mui/material/styles';
import styles from './style';

const OpenModal = ({ open, handleClose, component, mdlwidth, mdlHeading }) => {
  const theme = useTheme();
  const style = styles(theme);

  const handleIconClick = () => {
    handleClose();
  };

  return (
    <Modal open={open} onClose={handleClose} aria-labelledby="simple-modal-title" aria-describedby="simple-modal-description">
      <Box
        sx={{
            ...style.commonModalContent,
            borderRadius: '16px',
            border: '1px solid',
            borderColor: 'brand.border',
            boxShadow: theme.customShadows.z1,
            overflow: 'hidden'
        }}
        style={{
          width: mdlwidth ? mdlwidth : '50%'
        }}
      >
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
        
        <Box sx={style.modalboxComponet}>{component}</Box>
      </Box>
    </Modal>
  );
};

OpenModal.propTypes = {
  open: PropTypes.bool.isRequired,
  handleClose: PropTypes.func.isRequired,
  component: PropTypes.node,
  mdlwidth: PropTypes.string,
  mdlheight: PropTypes.string,
  mdlHeading: PropTypes.string
};

export default OpenModal;
   