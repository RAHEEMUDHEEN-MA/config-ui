import React, { useCallback, useMemo, useState, useEffect } from 'react';
import { TextField, Grid } from '@mui/material';
import { getFormProperty } from 'utils/formConfigHelper';
import { useTheme } from '@mui/material/styles';

const CoordinatesField = React.memo(({
    item,
    value,
    editable,
    onChange,
    onBlur,
    error,
    touched,
    helperText,
    // setFieldValue,
    disabled,
}) => {
    const theme = useTheme();

    const [latitude, setLatitude] = useState('');
    const [longitude, setLongitude] = useState('');

    useEffect(() => {
        if (Array.isArray(value) && value.length === 2) {
            setLatitude(value[0] || '');
            setLongitude(value[1] || '');
        } else {
            setLatitude('');
            setLongitude('');
        }
    }, [value]);

    // Display value for view mode
    const displayValue = useMemo(() => {
        if (Array.isArray(value) && value.length === 2) {
            return `${value[0]}, ${value[1]}`;
        }
        return '';
    }, [value]);

    const handleLatitudeChange = useCallback((e) => {
        if (!editable || disabled) return;
        const newLatitude = e.target.value;
        setLatitude(newLatitude);

        // Convert to number if type is coordinates-number
        const latValue = item.type === 'coordinates-number' ?
            (newLatitude === '' ? '' : parseFloat(newLatitude) || 0) :
            newLatitude;
        const lngValue = item.type === 'coordinates-number' ?
            (longitude === '' ? '' : parseFloat(longitude) || 0) :
            longitude;

        // Update Formik with array format
        const newValue = [latValue, lngValue];
        onChange(newValue);
    }, [editable, disabled, longitude, onChange, item.type]);

    const handleLongitudeChange = useCallback((e) => {
        if (!editable || disabled) return;
        const newLongitude = e.target.value;
        setLongitude(newLongitude);

        // Convert to number if type is coordinates-number
        const latValue = item.type === 'coordinates-number' ?
            (latitude === '' ? '' : parseFloat(latitude) || 0) :
            latitude;
        const lngValue = item.type === 'coordinates-number' ?
            (newLongitude === '' ? '' : parseFloat(newLongitude) || 0) :
            newLongitude;

        // Update Formik with array format
        const newValue = [latValue, lngValue];
        onChange(newValue);
    }, [editable, disabled, latitude, onChange, item.type]);

    const handleLatitudeBlur = useCallback((e) => {
        if (!editable || disabled) return;
        if (onBlur) {
            const syntheticEvent = {
                ...e,
                target: { ...e.target, name: item.fieldName }
            };
            onBlur(syntheticEvent);
        }
    }, [editable, disabled, onBlur, item.fieldName]);

    const handleLongitudeBlur = useCallback((e) => {
        if (!editable || disabled) return;
        if (onBlur) {
            const syntheticEvent = {
                ...e,
                target: { ...e.target, name: item.fieldName }
            };
            onBlur(syntheticEvent);
        }
    }, [editable, disabled, onBlur, item.fieldName]);

    if (!editable || disabled) {
        return (
            <TextField
                label={item.label}
                name={item.fieldName}
                value={displayValue}
                fullWidth
                variant="filled"
                disabled={true}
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
                        backgroundColor: '#f5f5f5',
                        border: '1px solid #E6E6E6',
                        borderRadius: '12px',
                        paddingRight: "0px",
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
    }

    return (
        <Grid container spacing={2}>

            <Grid item xs={6}>
                <TextField
                    label={
                        getFormProperty(item, 'isRequired') ? (
                            <span>
                                Latitude <span style={{ color: 'red' }}>*</span>
                            </span>
                        ) : 'Latitude'
                    }
                    name={`${item.fieldName}_lat`}
                    value={latitude}
                    onChange={handleLatitudeChange}
                    onBlur={handleLatitudeBlur}
                    fullWidth
                    variant="filled"
                    error={Boolean(touched && error)}
                    helperText={touched && error ? helperText : ''}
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
            </Grid>
            <Grid item xs={6}>
                <TextField
                    label={
                        getFormProperty(item, 'isRequired') ? (
                            <span>
                                Longitude <span style={{ color: 'red' }}>*</span>
                            </span>
                        ) : 'Longitude'
                    }
                    name={`${item.fieldName}_lng`}
                    value={longitude}
                    onChange={handleLongitudeChange}
                    onBlur={handleLongitudeBlur}
                    fullWidth
                    variant="filled"
                    error={Boolean(touched && error)}
                    helperText={touched && error ? helperText : ''}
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
            </Grid>
        </Grid>
    );
});

export default CoordinatesField;
