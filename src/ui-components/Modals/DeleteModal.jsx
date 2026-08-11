import React from 'react';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  Typography,
  IconButton,
  Box
} from '@mui/material';
import PropTypes from 'prop-types';
import CloseIcon from '@mui/icons-material/Close';
import commonStyles from 'assets/style/Style';
import { useTheme } from '@mui/material/styles';
const DeleteConfirmationModal = ({ open, handleClose, onDeleteConfirm, itemName }) => {

  const theme = useTheme();
  const styles = commonStyles(theme);

  return (
    <Dialog
      open={open}
      onClose={handleClose}
      maxWidth="xs"
      fullWidth
      PaperProps={{
        sx: {
          borderRadius: 2,
          minWidth: { xs: '280px', sm: '400px' }
        }
      }}
    >
      <DialogTitle
        sx={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          pb: 1
        }}
      >
        <Typography variant="h4" component="span" fontWeight={600}>
          Delete Confirmation
        </Typography>
        <IconButton
          aria-label="close"
          onClick={handleClose}
          size="small"
          sx={{
            color: 'grey.500',
            '&:hover': {
              color: 'grey.700',
              bgcolor: 'grey.100'
            }
          }}
        >
          <CloseIcon />
        </IconButton>
      </DialogTitle>

      <DialogContent sx={{ pt: 2, pb: 3 }}>
        <Box
          sx={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 2
          }}
        >
          {/* <WarningAmberRoundedIcon
            sx={{
              fontSize: 64,
              color: 'warning.main'
            }}
          /> */}
          <Typography
            variant="body1"
            color="text.primary"
            textAlign="center"
            sx={{ fontWeight: 500, pt: 2 }}
          >
            Are you sure you want to delete{itemName ? ` this ${itemName}` : ''}?
          </Typography>
          <Typography
            variant="body2"
            color="text.secondary"
            textAlign="center"
          >
            This action cannot be undone.
          </Typography>
        </Box>
      </DialogContent>

      <DialogActions sx={{ display: 'flex', justifyContent: 'center', px: 3, pb: 4, gap: 1 }}>
        <Button
          onClick={handleClose}
          variant="outlined"
          color="primary"
          sx={{
            minWidth: 100,
            textTransform: 'none',
            fontWeight: 500
          }}
        >
          Cancel
        </Button>
        <Button
          onClick={onDeleteConfirm}
          variant="contained"
          color="error"
          sx={{
            ...styles.cancelBtn,
            minWidth: 100,
            textTransform: 'none',
            fontWeight: 500
          }}
        >
          Delete
        </Button>
      </DialogActions>
    </Dialog>
  );
};

DeleteConfirmationModal.propTypes = {
  open: PropTypes.bool.isRequired,
  handleClose: PropTypes.func.isRequired,
  onDeleteConfirm: PropTypes.func.isRequired,
  itemName: PropTypes.string
};

export default DeleteConfirmationModal;
