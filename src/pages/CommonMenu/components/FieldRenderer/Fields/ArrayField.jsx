import React, { useMemo, useRef, useState } from 'react';
import { Autocomplete, TextField, Chip } from '@mui/material';
// import { useTheme } from '@mui/material/styles';
import { useSelector, useDispatch } from 'react-redux';
import { getReferenceData } from 'container/ReferenceDataContainer/slice';
import { getFormProperty } from 'utils/formConfigHelper';

const ArrayField = React.memo(({
    item,
    value,
    editable,
    onChange,
    error,
    touched,
    helperText
}) => {
    // const theme = useTheme();
    const dispatch = useDispatch();
    const referenceData = useSelector((state) => state.referenceData?.data || {});


    const [inputValue, setInputValue] = useState('');
    const debounceRef = useRef(null);

    const valueKey = item.optionData?.valueKey || item.optionData?.mappingKey || 'value';
    const labelKey = item.optionData?.labelKey || item.optionData?.mappingKey || 'name';
    const dataKey = item.optionData?.dataKey;

    const options = useMemo(() => {
        let baseOptions = [];

        if (item.options) {
            baseOptions = item.options;
        } else if (item.optionData?.values) {
            baseOptions = item.optionData.values.map(v => v.value || v);
        } else if (dataKey) {
            baseOptions = referenceData[dataKey] || [];
        }

        if (Array.isArray(value)) {
            const missing = value.filter(val =>
                !baseOptions.some(opt =>
                    (typeof opt === 'string' ? opt : opt[valueKey]) === val
                )
            );

            if (missing.length) {
                baseOptions = [
                    ...baseOptions,
                    ...missing.map(val => ({
                        [valueKey]: val,
                        [labelKey]: val,
                        isMissing: true
                    }))
                ];
            }
        }

        return baseOptions;
    }, [item, referenceData, value, valueKey, labelKey, dataKey]);

    const mappedValue = useMemo(() => {
        return (Array.isArray(value) ? value : []).map(val =>
            options.find(opt =>
                (typeof opt === 'string' ? opt : opt[valueKey]) === val
            ) || val
        );
    }, [value, options, valueKey]);

    const fetchData = (params = {}) => {
        if (item.optionData?.apiEndPoint && dataKey) {
            dispatch(getReferenceData({
                endPoint: item.optionData.apiEndPoint,
                apiModule: item.optionData.apiModule,
                dataKey,
                params: {
                    size: 10,
                    baseFilter: item.optionData?.baseFilter,
                    ...params
                }
            }));
        }
    };

    const handleOpen = () => {
        if (!referenceData[dataKey]?.length) {
            fetchData();
        }
    };

    const handleInputChange = (_, newInputValue, reason) => {
        if (reason === 'reset') return;

        setInputValue(newInputValue);

        if (reason !== 'input') return;

        clearTimeout(debounceRef.current);
        debounceRef.current = setTimeout(() => {
            if (newInputValue) {
                fetchData({
                    searchField: labelKey,
                    searchTerm: newInputValue
                });
            }
        }, 200);
    };

    if (!editable) {
        return (
            <TextField
                label={item.label}
                variant="filled"
                fullWidth
                value={(Array.isArray(value) ? value.join(', ') : value) || ''}
                InputLabelProps={{ shrink: true }}
                disabled
                InputProps={{
                    readOnly: true,
                }}
            />
        );
    }

    return (
        <Autocomplete
            multiple
            disablePortal
            options={options}
            value={mappedValue}
            inputValue={inputValue}
            onInputChange={handleInputChange}
            onOpen={handleOpen}
            isOptionEqualToValue={(option, val) => {
                const oVal = typeof option === 'string' ? option : option[valueKey];
                const vVal = typeof val === 'object' ? val[valueKey] : val;
                return oVal === vVal;
            }}
            getOptionLabel={(option) =>
                typeof option === 'string'
                    ? option
                    : option[labelKey] || option.name || option.label || ''
            }
            onChange={(_, newValue) => {
                onChange(
                    newValue.map(v =>
                        typeof v === 'object' ? v[valueKey] : v
                    )
                );
                setInputValue('');
            }}
            renderTags={(tagValue, getTagProps) =>
                tagValue.map((option, index) => (
                    <Chip
                        {...getTagProps({ index })}
                        key={index}
                        label={typeof option === 'string' ? option : option[labelKey]}
                        sx={{
                            borderRadius: '10px',
                            border: 'none',
                            boxShadow: '1px 1px 3px rgba(0, 0, 0, 0.2)',
                            height: '30px'
                        }}
                        variant="outlined"
                    />
                ))
            }
            renderInput={(params) => (
                <TextField
                    sx={{ backgroundColor: 'white' }}
                    {...params}
                    label={
                        <span>
                            {item.label}: selected({mappedValue.length})
                            {getFormProperty(item, 'isRequired') && <span style={{ color: 'red' }}> *</span>}
                        </span>
                    }
                    variant="outlined"
                    fullWidth
                    error={Boolean(touched && error)}
                    helperText={touched && error ? helperText : ''}
                />
            )}
            fullWidth
            freeSolo={item.freeSolo || item.type === 'array-string'}
        />
    );
});

export default ArrayField;
