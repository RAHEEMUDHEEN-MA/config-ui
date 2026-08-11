import React from 'react';
import { useField } from 'formik';
import { Field } from 'formik';
import { useTheme } from '@mui/material/styles';
import TextField from '@mui/material/TextField';
import PropTypes from 'prop-types';

const InnerTextField = ({ label, style, ...props }) => {
  const theme = useTheme();
  const [field] = useField(props.name);

  return (
    <Field
      {...field}
      {...props}
      shrink={true}
      style={style}
      label={label}
      fullWidth
      variant="filled"
      sx={{
        ...theme.typography.customInput,
        backgroundColor: 'white',
        border:"none",
       


        '& .MuiFilledInput-root': {
          backgroundColor: 'white',
          borderTop:"none",
          borderBottom:"none",
          borderRight:"none",
          borderLeft:"1px solid #b8b6b6",
          borderRadius: '0px',
          '&:hover': {
            boxShadow: `0 0 2px ${theme.palette.primary.main}`,
            backgroundColor: 'white',
            borderBottom:"none",
          },
          '&.Mui-focused': {
            boxShadow: `0 0 2px ${theme.palette.primary.main}`,
          }
        },

        '& .MuiFilledInput-underline:before': {
          borderBottom: 'none !important',
          borderTop: 'none !important',

        },
        '& .MuiFilledInput-underline:after': {
            borderBottom: `1px solid ${theme.palette.primary.main}`,
            borderTop: 'none !important',        },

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

InnerTextField.propTypes = {
  field: PropTypes.any,
  name: PropTypes.any,
  style: PropTypes.any,
  label: PropTypes.any,
  inputMode: PropTypes.string
};

export default InnerTextField;
