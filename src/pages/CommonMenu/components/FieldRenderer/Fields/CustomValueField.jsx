import React from 'react';
import { TextField } from '@mui/material';
import { Edit } from '@mui/icons-material';

const CustomValueField = React.memo(({ item, editable, getEditableStyles }) => {
    return (
        <TextField
            label={item.label}
            variant="outlined"
            value={item.value}
            fullWidth
            readOnly
            disabled
            multiline={!!item.multiline}
            InputLabelProps={{ shrink: true }}
            sx={getEditableStyles}
        />
    );
});

export default CustomValueField;
