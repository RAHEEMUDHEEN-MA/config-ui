import React, { useMemo, useRef, useState } from 'react';
import { Autocomplete, TextField, Chip } from '@mui/material';
import { useSelector, useDispatch } from 'react-redux';
import { getReferenceData } from 'container/ReferenceDataContainer/slice';
import { getFormProperty } from 'utils/formConfigHelper';

const ArrayObjectField = React.memo(({
    item,
    value,
    editable,
    onChange,
    error,
    touched,
    helperText
}) => {
    const dispatch = useDispatch();
    const referenceData = useSelector((state) => state.referenceData?.data || {});
    const [inputValue, setInputValue] = useState('');
    const debounceRef = useRef(null);

    const valueKey = item.optionData?.valueKey || 'type';
    const labelKey = item.optionData?.labelKey || item.optionData?.mappingKey || 'label';
    const objectKeys = item.optionData?.objectKeys || [valueKey];
    const dataKey = item.optionData?.dataKey;
    const lookupArray = (dataKey && referenceData[dataKey]) || item.optionData?.lookupArray || [];

    const extractedValues = useMemo(() => {
        if (!Array.isArray(value)) return [];
        return value.map(item =>
            typeof item === 'string' ? item : item[valueKey]
        );
    }, [value, valueKey]);

    const options = useMemo(() => {
        let baseOptions = [];

        if (item.options) {
            baseOptions = item.options;
        } else if (item.optionData?.values) {
            baseOptions = item.optionData.values.map(v => v.value || v);
        } else if (dataKey) {
            baseOptions = referenceData[dataKey] || [];
        }

        if (extractedValues.length) {
            const missing = extractedValues.filter(val =>
                !baseOptions.some(opt =>
                    (typeof opt === 'string' ? opt : opt.value || opt[valueKey]) === val
                )
            );

            if (missing.length) {
                baseOptions = [
                    ...baseOptions,
                    ...missing.map(val => ({ value: val, label: val, isMissing: true }))
                ];
            }
        }

        return baseOptions;
    }, [item, referenceData, extractedValues, valueKey, dataKey]);

    const mappedValue = useMemo(() => {
        return extractedValues.map(val =>
            options.find(opt =>
                (typeof opt === 'string' ? opt : opt.value || opt[valueKey]) === val
            ) || val
        );
    }, [extractedValues, options, valueKey]);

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

    const handleChange = (_, newValue) => {
        const fieldMapping = item.optionData?.fieldMapping || {};

        const rebuiltObjects = newValue.map(v => {
            const selectedValue = typeof v === 'object' ? (v.value || v[valueKey]) : v;

            const lookupItem = lookupArray.find(item => item[valueKey] === selectedValue);

            if (!lookupItem) {
                return { [valueKey]: selectedValue };
            }

            if (Object.keys(fieldMapping).length > 0) {
                const result = {};

                Object.entries(fieldMapping).forEach(([targetKey, config]) => {
                    if (typeof config === 'string') {
                        result[targetKey] = lookupItem[config];
                    } else if (typeof config === 'object') {
                        if (config.source) {
                            if (config.nested) {
                                result[targetKey] = {};
                                Object.entries(config.nested).forEach(([nestedKey, sourceField]) => {
                                    result[targetKey][nestedKey] = lookupItem[sourceField] || lookupItem[config.source];
                                });
                            } else {
                                result[targetKey] = lookupItem[config.source];
                            }
                        } else if (config.default !== undefined) {
                            result[targetKey] = config.default;
                        }
                    }
                });

                return result;
            }

            return objectKeys.reduce((obj, key) => {
                if (lookupItem[key] !== undefined) {
                    obj[key] = lookupItem[key];
                }
                return obj;
            }, {});
        });

        onChange(rebuiltObjects);
        setInputValue('');
    };

    if (!editable) {
        const displayKey = item.displayKey || item.optionData?.displayKey || 'name';
        const displayValue = Array.isArray(value)
            ? value.map(v => {
                if (typeof v === 'object' && v !== null) {
                    return v[displayKey] || v[labelKey] || v[valueKey] || '';
                }
                return v;
            }).filter(Boolean).join(', ')
            : '';

        return (
            <TextField
                label={item.label}
                variant="filled"
                fullWidth
                value={displayValue}
                InputLabelProps={{ shrink: true }}
                disabled
                InputProps={{ readOnly: true }}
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
                const oVal = typeof option === 'string' ? option : (option.value || option[valueKey]);
                const vVal = typeof val === 'object' ? (val.value || val[valueKey]) : val;
                return oVal === vVal;
            }}
            getOptionLabel={(option) =>
                typeof option === 'string'
                    ? option
                    : option.label || option[labelKey] || option.name || ''
            }
            onChange={handleChange}
            renderTags={(tagValue, getTagProps) =>
                tagValue.map((option, index) => (
                    <Chip
                        {...getTagProps({ index })}
                        key={index}
                        label={typeof option === 'string' ? option : (option.label || option[labelKey])}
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
        />
    );
});

export default ArrayObjectField;
