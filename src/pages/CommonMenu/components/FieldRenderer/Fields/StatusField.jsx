import React, { useMemo } from 'react';
import { Autocomplete, TextField, Box } from '@mui/material';
import Status from 'ui-components/Common/Status';
import { useTheme } from '@mui/material/styles';

const StatusField = React.memo(({
  item,
  value,
  editable,
  onChange,
  error,
  touched,
  helperText,
}) => {
  const theme = useTheme();
  const options = useMemo(
    () => item.optionData?.values?.map(v => v.value) || [],
    [item.optionData?.values]
  );

  const commonStyles = {
    '&.MuiFormControl-root': {
      label: {
        color: '#1B1B1B',
        opacity: '.5',
        fontSize: '16px'
      }
    },
    ...theme.typography?.customInput,
    backgroundColor: 'white',
    borderBottom: 'none !important',

    '& .MuiFilledInput-root': {
      backgroundColor: 'transparent',
      border: '1px solid #E6E6E6',
      borderRadius: '12px',
      fontSize: '16px',
      color: '#515151',
      textTransform: 'capitalize',
      '&:hover': {
        boxShadow: `0 0 2px ${theme.palette.primary.main}`,
        backgroundColor: 'transparent',
      },
      '&.Mui-focused': {
        boxShadow: `0 0 2px ${theme.palette.primary.main}`,
        borderColor: theme.palette.primary.main
      },
      '&.Mui-disabled': {
        backgroundColor: '#f5f5f5'
      },
    },
    '& .MuiFilledInput-underline:before': {
      borderBottom: 'none !important'
    },
    '& .MuiFilledInput-underline:after': {
      borderBottom: `1px solid ${theme.palette.primary.main}`
    }
  };

  if (editable) {
    return (
      <Autocomplete
        options={options}
        value={value || null}
        onChange={(_, newValue) => onChange(newValue)}
        disableClearable
        renderInput={(params) => (
          <TextField
            {...params}
            label={item.label}
            error={Boolean(touched && error)}
            helperText={touched && error ? helperText : ''}
            variant="filled"
            InputProps={{
              ...params.InputProps,
              readOnly: true,
              startAdornment: value ? (
                <Box sx={{ display: 'flex', alignItems: 'center', mr: 1 }}>
                  <Status status={value} />
                </Box>
              ) : null,
              sx: {
                backgroundColor: 'white',
                '&:hover': {
                  backgroundColor: 'white',
                },
                '&.Mui-focused': {
                  backgroundColor: 'white',
                }
              }
            }}
            sx={{
              ...commonStyles,
              '& input': {
                color: 'transparent',
                textShadow: '0 0 0 transparent',
                cursor: 'pointer',
                caretColor: 'transparent',
              },
            }}
          />
        )}
        renderOption={(props, option) => (
          <li {...props}>
            <Status status={option} />
          </li>
        )}
        fullWidth
      />
    );
  }

  return (
    <TextField
      label={item.label}
      variant="filled"
      fullWidth
      InputLabelProps={{ shrink: true }}
      disabled
      InputProps={{
        readOnly: true,
        startAdornment: value && <Status status={value} />,
      }}
      sx={{
        ...commonStyles,
        '& .MuiInputBase-input': {
          // paddingTop: '25px !important'
        }
      }}
    />
  );
});

export default StatusField;
