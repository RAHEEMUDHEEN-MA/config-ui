import React, { useMemo, useRef, useEffect, useState } from 'react';
import { Autocomplete, TextField } from '@mui/material';
import { useSelector, useDispatch } from 'react-redux';
import { getReferenceData, clearReferenceData } from 'container/ReferenceDataContainer/slice';
import { getFormProperty } from 'utils/formConfigHelper';

const SelectField = React.memo(({
    item,
    value,
    editable,
    onChange,
    error,
    touched,
    helperText,
    setFieldValue,
    formValues
}) => {
    const dispatch = useDispatch();
    const referenceData = useSelector((state) => state.referenceData?.data || {});

    const debounceRef = useRef(null);

    const valueKey = item.optionData?.valueKey || item.optionData?.mappingKey || 'value';
    const labelKey = item.optionData?.labelKey || item.optionData?.mappingKey || 'name';
    const dataKey = item.optionData?.dataKey;

    // --- dependsOn field logic-------------------
    const dependsOn = item.optionData?.dependsOn;
    const parentValue = dependsOn ? formValues?.[dependsOn.field] : undefined;
    const prevParentRef = useRef(parentValue);

    useEffect(() => {
        if (!dependsOn) return;
        if (prevParentRef.current === parentValue) return;
        prevParentRef.current = parentValue;

        onChange(null);
        if (dataKey) {
            dispatch(clearReferenceData({ dataKey }));
        }

        if (parentValue) {
            fetchData({
                baseFilter: {
                    [dependsOn.filterKey]: { eq: parentValue }
                }
            });
        }
    }, [parentValue]);

    const options = useMemo(() => {
        let baseOptions = [];

        if (item.options) {
            baseOptions = item.options;
        } else if (item.optionData?.values) {
            baseOptions = item.optionData.values.map(v => v.value || v);
        } else if (dataKey) {
            baseOptions = referenceData[dataKey] || [];
        }

        if (value && !baseOptions.some(opt =>
            (typeof opt === 'string' ? opt : opt[valueKey]) === value
        )) {
            baseOptions = [
                ...baseOptions,
                {
                    [valueKey]: value,
                    [labelKey]: value,
                    isMissing: true
                }
            ];
        }

        return baseOptions;
    }, [item, referenceData, value, valueKey, labelKey, dataKey]);

    const mappedValue = useMemo(() => {
        if (!value) return null;

        if (item.optionData?.dataKey) {
            const foundOption = options.find(opt =>
                (typeof opt === 'string' ? opt : opt[valueKey]) === value
            );

            if (!foundOption) {
                return {
                    [valueKey]: value,
                    [labelKey]: value,
                    isPlaceholder: true
                };
            }

            return foundOption;
        }

        return value;
    }, [value, options, valueKey, labelKey, item.optionData?.dataKey]);

    const [inputValue, setInputValue] = useState('');

    useEffect(() => {
        if (mappedValue) {
            const label = typeof mappedValue === 'string'
                ? mappedValue
                : mappedValue[labelKey] || mappedValue?.name || '';
            setInputValue(label);
        } else {
            setInputValue('');
        }
    }, [value]);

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
        if (dependsOn && !parentValue) return;
        if (!referenceData[dataKey]?.length) {
            const params = dependsOn && parentValue
                ? { baseFilter: { [dependsOn.filterKey]: { eq: parentValue } } }
                : {};
            fetchData(params);
        }
    };

    const handleInputChange = (_, newInputValue, reason) => {
        if (reason === 'input') {
            setInputValue(newInputValue);
            clearTimeout(debounceRef.current);
            debounceRef.current = setTimeout(() => {
                if (newInputValue) {
                    fetchData({
                        searchField: labelKey,
                        searchTerm: newInputValue
                    });
                }
            }, 200);
        } else if (reason === 'reset' || reason === 'clear') {
        }
    };

    if (!editable) {
        return (
            <TextField
                label={
                    getFormProperty(item, 'isRequired') ? (
                        <span>
                            {item.label} <span style={{ color: 'red' }}>*</span>
                        </span>
                    ) : item.label
                }
                variant="filled"
                fullWidth
                value={value || ''}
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
            options={options}
            value={mappedValue}
            inputValue={inputValue}
            onInputChange={handleInputChange}
            onOpen={handleOpen}
            disableClearable={getFormProperty(item, 'isRequired')}
            isOptionEqualToValue={(option, val) => {
                if (!val) return false;
                const optionValue = typeof option === 'string' ? option : option[valueKey];
                const valValue = typeof val === 'object' ? val[valueKey] : val;
                return optionValue === valValue;
            }}
            getOptionLabel={(option) => {
                if (typeof option === 'string') return option;
                return option[labelKey] || option?.name || option?.label || option?.value || "";
            }}
            onChange={(_, newValue) => {
                const submitValue = newValue
                    ? (typeof newValue === 'object' ? newValue[valueKey] : newValue)
                    : null;
                onChange(submitValue);

                if (item.optionData?.onSelectMap && setFieldValue && newValue && typeof newValue === 'object') {
                    Object.entries(item.optionData.onSelectMap).forEach(([targetField, sourceKey]) => {
                        setFieldValue(targetField, newValue[sourceKey] || '');
                    });
                }
            }}
            renderInput={(params) => (
                <TextField
                    sx={{ backgroundColor: 'white' }}
                    {...params}
                    label={
                        getFormProperty(item, 'isRequired') ? (
                            <span>
                                {item.label} <span style={{ color: 'red' }}>*</span>
                            </span>
                        ) : item.label
                    }
                    error={Boolean(touched && error)}
                    helperText={touched && error ? helperText : ''}
                    variant="outlined"
                    fullWidth
                />
            )}
            fullWidth
        />
    );
});

export default SelectField;
