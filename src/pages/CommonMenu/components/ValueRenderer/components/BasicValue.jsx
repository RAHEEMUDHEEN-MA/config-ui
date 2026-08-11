import React, { useMemo } from 'react';
import { get } from 'lodash';
import { Typography, Box } from '@mui/material';
import { getFormattedValue } from 'utils/fieldUtils';

const BasicValue = ({ item, data }) => {
    const value = get(data, item.fieldName) ?? get(data, item.altFieldName);

    const displayValue = useMemo(() => {
        return getFormattedValue(value, item.type, item);
    }, [value, item.type, item]);

    return (
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 0.5 }}>
            <Typography variant="caption" color="text.secondary" sx={{ fontSize: '0.75rem' }}>
                {item.label}
            </Typography>
            <Typography variant="subtitle1" color="text.primary" sx={{ fontWeight: 500, fontSize: '0.875rem', lineHeight: 1.2 }}>
                {displayValue || '-'}
            </Typography>
        </Box>
    );
};

export default BasicValue;
