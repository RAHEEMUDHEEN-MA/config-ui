import React from 'react';
import { useField } from 'formik';
import { Field } from 'formik';
import { useTheme } from '@mui/material/styles';
import TextField from '@mui/material/TextField';
import PropTypes from 'prop-types';

const TextFieldComponent = ({ label, style, ...props }) => {
  const theme = useTheme();
  const [field] = useField(props.name);

  return (
    <Field
      {...field}
      {...props}
      style={style}
      label={label}
      fullWidth
      variant="filled"
      sx={{
        ...theme.typography.customInput,
        backgroundColor: 'white',
        borderBottom: 'none !important',

        '& .MuiFilledInput-root': {
          backgroundColor: 'white',
          border: '1px solid #E6E6E6',
          borderRadius: '12px',
          paddingRight:"0px",
          '&:hover': {
            boxShadow: `0 0 2px ${theme.palette.primary.main}`,
            backgroundColor: 'white',
          },
          '&.Mui-focused': {
            boxShadow: `0 0 2px ${theme.palette.primary.main}`,
            borderColor: theme.palette.primary.main
          }
        },

        '& .MuiFilledInput-underline:before': {
          borderBottom: 'none !important'
        },
        '& .MuiFilledInput-underline:after': {
          borderBottom: `1px solid ${theme.palette.primary.main}`
        },

        '&.MuiFormControl-root': {
          input: {
            backgroundColor: '#FFFFFF',
            color: '#515151',
            fontSize: '16px',
            borderRadius: '12px'
          },
          label: {
            color: '#1B1B1B',
            opacity: '.5',
            fontSize: '16px'
          }
        }
      }}
      component={TextField}
    />
  );
};

TextFieldComponent.propTypes = {
  field: PropTypes.any,
  name: PropTypes.any,
  style: PropTypes.any,
  label: PropTypes.any,
  inputMode: PropTypes.string
};

export default TextFieldComponent;
