import React from 'react';
import Select from '@mui/material/Select';
import FormControl from '@mui/material/FormControl';
import InputLabel from '@mui/material/InputLabel';
import MenuItem from '@mui/material/MenuItem';
import PropTypes from 'prop-types';

import { useTheme } from '@mui/material/styles';

const Dropdown = ({ field, form, options, label, dropDownKey = 'id', dropDownName = 'name', ...props }) => {
  const theme = useTheme();

  const handleChange = (event) => {
    const selectedValue = event.target.value;
    form.setFieldValue(field.name, selectedValue);
    if (props.onChange) {
      props.onChange(event, { [dropDownName]: selectedValue });
    }
  };

  return (
    <FormControl fullWidth variant="filled">
      <InputLabel
        htmlFor="filled-select"
        sx={{
          '&.MuiInputLabel-root': {
            fontSize: '16px',
            color: '#1B1B1B',
            opacity: '0.5'
          }
        }}
      >
        {label}
      </InputLabel>
      <Select
        {...field}
        {...props}
        label={label}
        value={field.value || ''}
        onChange={handleChange}
        onBlur={field.onBlur}
        displayEmpty
        inputProps={{ 'aria-label': 'Without label' }}
        sx={{
          '&.MuiFilledInput-root': {
            backgroundColor: 'transparent',
            border: '1px solid #E6E6E6',
            borderRadius: '12px',
            fontSize: '16px',
            color: '#515151',
            textTransform: 'capitalize',
            '&:hover': {
              boxShadow: `0 0 2px ${theme.palette.primary.main}`
            },
            '&.Mui-focused': {
              boxShadow: `0 0 2px ${theme.palette.primary.main}`,
            },
            '& .MuiSelect-select': {
              backgroundColor: 'white',
              borderRadius: '12px'
            }
          },
          '&.MuiFilledInput-underline:before': {
            borderBottom: 'none !important'
          },
          '&.MuiFilledInput-underline:after': {
            borderBottom: `1px solid ${theme.palette.primary.main}`
          }
        }}
      >
        {options &&
          options.map((option, index) => (
            <MenuItem key={index} value={option[dropDownKey]} sx={{ textTransform: 'capitalize' }}>
              {option[dropDownName]}
            </MenuItem>
          ))}
      </Select>
    </FormControl>
  );
};

Dropdown.propTypes = {
  field: PropTypes.any,
  form: PropTypes.any,
  options: PropTypes.array,
  label: PropTypes.any,
  datas: PropTypes.any,
  onChange: PropTypes.func
};

export default Dropdown;
