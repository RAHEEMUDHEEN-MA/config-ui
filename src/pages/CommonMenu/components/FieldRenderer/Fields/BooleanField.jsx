import React from 'react';
import { FormControlLabel, Checkbox, TextField } from '@mui/material';

const BooleanField = React.memo(({ item, value, editable, onChange }) => {
  const checked = value === 'TRUE' || value === true || value === 1 || value === 'Yes';

  if (!editable) {
    return (
      <TextField
        label={item.label}
        value={checked ? 'Yes' : 'No'}
        fullWidth
        variant="outlined"
        InputProps={{
          readOnly: true,
        }}
        sx={{
          '& .MuiInputBase-input': {
            cursor: 'default',
          },
        }}
      />
    );
  }

  return (
    <FormControlLabel
      control={
        <Checkbox
          sx={{ paddingLeft: '12px' }}
          checked={checked}
          onChange={(e) => onChange(e.target.checked)}
        />
      }
      label={item.label}
    />
  );
});

export default BooleanField;
