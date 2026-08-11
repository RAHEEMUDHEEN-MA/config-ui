import React from 'react';
import { Grid, Button, IconButton, Paper, Typography, Box, Chip } from '@mui/material';
import { Delete as DeleteIcon, Add as AddIcon } from '@mui/icons-material';
// import { getIn } from 'formik';
import FieldMapper from '../FieldMapper';
// import FieldMapper from '../../FieldMapper';

const DynamicArrayField = ({
    item,
    value = [],
    onChange,
    editable,
    formik,
    ...props
}) => {

    const schema = item.schema || [];


    const handleAdd = () => {
        const newItem = schema.reduce((acc, field) => {
            acc[field.fieldName] = field.defaultValue || '';
            return acc;
        }, {});
        onChange([...(value || []), newItem]);
    };

    const handleRemove = (index) => {
        const newValue = [...(value || [])];
        newValue.splice(index, 1);
        onChange(newValue);
    };

    if (!editable) {
        return (
            <Paper variant="outlined" sx={{ p: 2 }}>
                <Typography variant="subtitle2" gutterBottom>{item.label}</Typography>
                <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
                    {(value || []).map((row, index) => {
                        const label = schema.map(field => row[field.fieldName]).filter(Boolean).join(' : ');
                        return <Chip key={index} label={label} variant="outlined" />;
                    })}
                </Box>
                {(!value || value.length === 0) && <Typography variant="body2">-</Typography>}
            </Paper>
        );
    }

    return (
        <Paper variant="outlined" sx={{ p: 1.5 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                <Typography variant="subtitle2">{item.label}</Typography>
                <Button
                    startIcon={<AddIcon />}
                    variant="text"
                    size="small"
                    onClick={handleAdd}
                    sx={{ p: 0, minWidth: 'auto' }}
                >
                    Add
                </Button>
            </div>

            {(value || []).map((row, index) => (
                <Box key={index} sx={{
                    display: 'flex',
                    alignItems: 'flex-start',
                    gap: 1,
                    mb: 1,
                    p: 1,
                    backgroundColor: '#f9f9f9',
                    borderRadius: 1
                }}>
                    <Grid container spacing={1} alignItems="center">
                        {schema.map((field) => {
                            const childItem = {
                                ...field,
                                fieldName: `${item.fieldName}[${index}].${field.fieldName}`,
                                label: field.label,
                            };

                            return (
                                <Grid item xs={12} md={field.size || 6} key={field.fieldName}>
                                    <React.Suspense fallback={<div>...</div>}>
                                        <FieldMapper
                                            type={field.type}
                                            item={childItem}
                                            value={row[field.fieldName]}
                                            editable={true}
                                            formik={formik}
                                            {...props}
                                        />
                                    </React.Suspense>
                                </Grid>
                            );
                        })}
                    </Grid>
                    <IconButton
                        onClick={() => handleRemove(index)}
                        size="small"
                        color="error"
                        sx={{ mt: 0.5 }}
                    >
                        <DeleteIcon fontSize="small" />
                    </IconButton>
                </Box>
            ))}
        </Paper>
    );
};

export default DynamicArrayField;
