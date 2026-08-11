import React from 'react';
import { Typography, Box } from '@mui/material';

const AddressValue = ({ item, data }) => {
    const value = data?.[item.fieldName];

    if (!value) return (
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 0.5 }}>
            <Typography variant="caption" color="text.secondary" sx={{ fontSize: '0.75rem' }}>
                {item.label}
            </Typography>
            <Typography variant="subtitle1" color="text.primary" sx={{ fontWeight: 500, fontSize: '0.875rem', lineHeight: 1.2 }}>
                -
            </Typography>
        </Box>
    );

    // Handle if value is an object
    const formattedAddress = typeof value === 'object'
        ? [value.street, value.city, value.state, value.postalCode].filter(Boolean).join(', ')
        : value;

    return (
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 0.5 }}>
            <Typography variant="caption" color="text.secondary" sx={{ fontSize: '0.75rem' }}>
                {item.label}
            </Typography>
            <Typography variant="subtitle1" color="text.primary" sx={{ fontWeight: 500, fontSize: '0.875rem', lineHeight: 1.2 }}>
                {formattedAddress || '-'}
            </Typography>
        </Box>
    );
};

export default AddressValue;
