import React from 'react';
import { get } from 'lodash';
import { Typography, Box, Chip } from '@mui/material';

const DynamicArrayValue = ({ item, data }) => {
    const value = get(data, item.fieldName) ?? [];
    const arrayData = Array.isArray(value) ? value : [];
    const schema = item.schema || [];

    return (
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
            <Typography variant="caption" color="text.secondary" sx={{ fontSize: '0.75rem' }}>
                {item.label} {arrayData.length > 0 && `(${arrayData.length})`}
            </Typography>
            <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
                {arrayData.length > 0 ? (
                    arrayData.map((row, index) => {
                        const label = schema?.map(field => row[field.fieldName]).filter(Boolean).join(' : ');
                        return (
                            <Chip
                                key={index}
                                label={label || '-'}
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

export default DynamicArrayValue;
