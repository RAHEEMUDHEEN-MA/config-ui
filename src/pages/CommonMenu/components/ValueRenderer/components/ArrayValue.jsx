import React from 'react';
import { get } from 'lodash';
import { Typography, Box, Chip } from '@mui/material';

const ArrayValue = ({ item, data }) => {
    const value = get(data, item.fieldName) ?? [];

    const arrayData = Array.isArray(value) ? value : [];

    return (
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
            <Typography variant="caption" color="text.secondary" sx={{ fontSize: '0.75rem' }}>
                {item.label} {arrayData.length > 0 && `(${arrayData.length})`}
            </Typography>
            <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
                {arrayData.length > 0 ? (
                    arrayData.map((val, index) => {
                        let displayValue = val;
                        if (typeof val === 'object' && val !== null) {
                            const valueKey = item.optionData?.valueKey || 'type';
                            const labelKey = item.optionData?.labelKey || 'label';
                            const displayKey = item?.displayKey || 'name';

                            if (item.optionData?.values) {
                                const option = item.optionData.values.find(opt => opt.value === val[valueKey]);
                                displayValue = val[displayKey] || option?.label || val[valueKey] || val[labelKey] || JSON.stringify(val);
                            } else {
                                displayValue = val[displayKey] || val[labelKey] || val[valueKey] || val.name || JSON.stringify(val);
                            }
                        }

                        return (
                            <Chip
                                key={index}
                                label={displayValue}
                                size="small"
                                sx={{
                                    borderRadius: '4px',
                                    backgroundColor: '#E0E0E0',
                                    color: '#333',
                                    fontWeight: 500
                                }}
                            />
                        );
                    })
                ) : (
                    <Typography variant="body2" color="text.secondary">-</Typography>
                )}
            </Box>
        </Box>
    );
};

export default ArrayValue;
