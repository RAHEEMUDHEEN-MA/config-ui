import React, { useCallback, useMemo } from 'react';
import { TextField } from '@mui/material';
import { useTheme } from '@mui/material/styles';
import { getFormProperty } from 'utils/formConfigHelper';

const DateField = React.memo(({
    item,
    value,
    editable,
    onChange,
    onBlur,
    error,
    touched,
    helperText,
}) => {
    const theme = useTheme();

    const displayValue = useMemo(() => {
        if (!value) return '';
        if (editable) {
            try {
                const date = new Date(value);
                return date.toISOString().split('T')[0];
            } catch {
                return '';
            }
        }
        try {
            const date = new Date(value);
            const day = String(date.getDate()).padStart(2, '0');
            const month = String(date.getMonth() + 1).padStart(2, '0');
            const year = date.getFullYear();
            return `${day}/${month}/${year}`;
        } catch {
            return value;
        }
    }, [value, editable]);

    const handleChange = useCallback((e) => {
        if (!editable) return;
        const inputValue = e.target.value;

        if (inputValue) {
            const date = new Date(inputValue);
            onChange(date.toISOString());
        } else {
            onChange('');
        }
    }, [editable, onChange]);

    return (
        <TextField
            label={
                getFormProperty(item, 'isRequired') && editable ? (
                    <span>
                        {item.label} <span style={{ color: 'red' }}>*</span>
                    </span>
                ) : item.label
            }
            name={item.fieldName}
            value={displayValue}
            onChange={handleChange}
            onBlur={onBlur}
            type={editable ? "date" : "text"}
            fullWidth
            variant="filled"
            disabled={!editable}
            error={editable && Boolean(touched && error)}
            helperText={editable && touched && error ? helperText : ''}
            InputLabelProps={{ shrink: true }}
            sx={{
                '&.MuiFormControl-root': {
                    input: {
                        backgroundColor: '#FFFFFF',
                        color: '#515151',
                        fontSize: '16px',
                        borderRadius: '12px',
                    },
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
                    backgroundColor: 'white',
                    border: '1px solid #E6E6E6',
                    borderRadius: '12px',
                    paddingRight: "0px",
                    '&:hover': {
                        boxShadow: `0 0 2px ${theme.palette.primary.main}`,
                        backgroundColor: 'white',
                    },
                    '&.Mui-focused': {
                        boxShadow: `0 0 2px ${theme.palette.primary.main}`,
                        borderColor: theme.palette.primary.main
                    },
                    '&.Mui-disabled': {
                        backgroundColor: '#f5f5f5'
                    },
                    '&.Mui-error': {
                        borderColor: theme.palette.error.main
                    }
                },
                '& .MuiFilledInput-underline:before': {
                    borderBottom: 'none !important'
                },
                '& .MuiFilledInput-underline:after': {
                    borderBottom: `1px solid ${theme.palette.primary.main}`
                },
            }}
        />
    );
});

export default DateField;
