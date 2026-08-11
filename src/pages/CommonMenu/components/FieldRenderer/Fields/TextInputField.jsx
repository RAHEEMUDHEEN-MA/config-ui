import React, { useCallback, useMemo } from 'react';
import { TextField } from '@mui/material';
import { getFormattedValue } from 'utils/fieldUtils';
import { getFormProperty } from 'utils/formConfigHelper';
import { useTheme } from '@mui/material/styles';

const TextInputField = React.memo(({
    item,
    value,
    editable,
    onChange,
    onBlur,
    error,
    touched,
    helperText,
    setFieldValue,
    disabled,
}) => {
    const theme = useTheme();

    const displayValue = useMemo(() => {
        if (editable && (item.type === 'cash' || item.type === 'number')) {
            return value?.toString() || '';
        }
        return getFormattedValue(value, item.type, item);
    }, [editable, value, item.type, item]);

    const handleChange = useCallback((e) => {
        if (!editable || disabled) return;

        const inputValue = e.target.value;
        let processedValue = inputValue;

        switch (item.type) {
            case 'cash':
            case 'number': {
                const rawValue = inputValue.replace(/,/g, '').replace(/[^\d.-]/g, '');
                const parts = rawValue.split('.');
                if (parts.length > 2) {
                    processedValue = parseInt(parts[0] + '.' + parts.slice(1).join('')) || 0;
                } else {
                    processedValue = parseInt(rawValue) || 0;
                }
                break;
            }
            case 'phone': {
                const rawValue = inputValue.replace(/[^\d+\-\s().]/g, '');
                processedValue = rawValue;
                break;
            }
            case 'percentage': {
                const rawValue = inputValue.replace(/%/g, '').replace(/[^\d.-]/g, '').trim();
                processedValue = rawValue;
                break;
            }
            case 'duration': {
                const rawValue = inputValue.replace(/[^\d.]/g, '');
                const hours = parseFloat(rawValue) || 0;
                processedValue = hours * 60;
                break;
            }
            case 'distance': {
                const rawValue = inputValue.replace(/[^\d.]/g, '');
                const km = parseFloat(rawValue) || 0;
                processedValue = km * 1000;
                break;
            }
            default:
                const maxLength = getFormProperty(item, 'maxLength');
                if (maxLength && (item.type === 'text' || item.type === 'email' || item.type === 'phone')) {
                    if (inputValue.length > maxLength) {
                        return;
                    }
                }
                processedValue = inputValue;
        }

        onChange(processedValue);
    }, [editable, disabled, item.type, item, onChange]);

    const handleBlur = useCallback((e) => {
        if (!editable || disabled) return;

        if (onBlur) onBlur(e);

        if (item.type === 'cash' || item.type === 'number') {
            if (value) {
                const cleaned = value.toString().replace(/,/g, '');
                const parsed = parseFloat(cleaned);
                if (!isNaN(parsed)) {
                    onChange(parsed);
                }
            }
        }
    }, [editable, disabled, item.type, value, onChange, onBlur]);

    const getHelperText = () => {
        if (item.type === 'textarea' && editable && !disabled) {
            const maxLength = getFormProperty(item, 'maxLength') || 1000;
            const currentLength = (value || '').length;

            if (maxLength) {
                const counterText = `${currentLength}/${maxLength}`;
                if (touched && error) {
                    return `${helperText} (${counterText})`;
                }
                return counterText;
            }
        }

        return editable && !disabled && touched && error ? helperText : '';
    };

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
            onBlur={handleBlur}
            fullWidth
            multiline={!!item.multiline}
            rows={item.multiline || undefined}
            variant="filled"
            disabled={!editable || disabled}
            error={editable && !disabled && Boolean(touched && error)}
            helperText={getHelperText()}
            sx={{
                '&.MuiFormControl-root': {
                    input: {
                        backgroundColor: '#FFFFFF',
                        color: '#515151',
                        fontSize: '16px',
                        borderRadius: '12px',
                        // padding: '16px',
                    },
                    textarea: {
                        backgroundColor: '#FFFFFF',
                        color: '#515151',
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

export default TextInputField;
