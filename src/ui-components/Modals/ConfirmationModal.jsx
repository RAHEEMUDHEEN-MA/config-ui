import React from 'react';
import PropTypes from 'prop-types';
import {
    Button,
    Dialog,
    DialogActions,
    DialogContent,
    DialogContentText,
    DialogTitle
} from '@mui/material';

const ConfirmationModal = ({ open, title, content, onConfirm, onCancel, confirmText = 'Confirm', cancelText = 'Cancel' }) => {
    return (
        <Dialog
            open={open}
            onClose={onCancel}
            aria-labelledby="alert-dialog-title"
            aria-describedby="alert-dialog-description"
            // PaperProps={{
            //     sx: {
            //         borderRadius: '12px',
            //         padding: '8px',
            //         boxShadow: '0px 10px 30px rgba(0, 0, 0, 0.1)'
            //     }
            // }}
            PaperProps={{
                sx: {
                    borderRadius: 2,
                    minWidth: { xs: '280px', sm: '400px' },
                    maxWidth: '400px',
                }
            }}
            size="small"
        >
            <DialogTitle id="alert-dialog-title" sx={{ fontWeight: 600 }}>{title}</DialogTitle>
            <DialogContent>
                <DialogContentText id="alert-dialog-description">
                    {content}
                </DialogContentText>
            </DialogContent>
            <DialogActions sx={{ padding: '16px 24px' }}>
                <Button onClick={onCancel} color="secondary" sx={{ textTransform: 'none', fontWeight: 500 }}>
                    {cancelText}
                </Button>
                <Button onClick={onConfirm} color="primary" variant="contained" autoFocus sx={{ borderRadius: '6px', textTransform: 'none', boxShadow: 'none' }}>
                    {confirmText}
                </Button>
            </DialogActions>
        </Dialog>
    );
};

ConfirmationModal.propTypes = {
    open: PropTypes.bool.isRequired,
    title: PropTypes.string.isRequired,
    content: PropTypes.string.isRequired,
    onConfirm: PropTypes.func.isRequired,
    onCancel: PropTypes.func.isRequired,
    confirmText: PropTypes.string,
    cancelText: PropTypes.string
};

export default ConfirmationModal;
