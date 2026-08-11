import React, { useMemo } from 'react';
import { Grid } from '@mui/material';
import { getFieldSize, visibility } from 'utils/fieldUtils';
import ValueMapper from './ValueMapper';

const ValueRenderer = ({ item, data, role }) => {

    const isVisible = useMemo(() => {
        return visibility(item, data, role);
    }, [item, data, role]);

    if (!isVisible) return null;

    return (
        <Grid item xs={12} md={getFieldSize(item.size || 'md')}>
            <ValueMapper item={item} data={data} />
        </Grid>
    );
};

export default ValueRenderer;
