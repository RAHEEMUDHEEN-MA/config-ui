import React from 'react';
import { Box, Button, FormControl, Grid, InputLabel, MenuItem, Popover, Select, TextField, IconButton, Chip, Divider, Autocomplete } from '@mui/material';
import RemoveCircleOutlineIcon from '@mui/icons-material/RemoveCircleOutline';
import { useDispatch, useSelector } from 'react-redux';
import { getReferenceData } from 'container/ReferenceDataContainer/slice';


const FilterPopover = ({
    anchorEl,
    filters,
    handleClose,
    handleFilterByChange,
    handleOperatorChange,
    handleFilterValueChange,
    hanldeFilterApply,
    hanldeDropDownDatafetch,
    clearFilters,
    addNewFilter,
    removeFilter,
    filterables
}) => {

    const referenceData = useSelector((state) => state.referenceData?.data || {});
    const dispatch = useDispatch();
    const open = Boolean(anchorEl);

    const booleanValues = [
        { value: "true" },
        { value: "false" },
    ];

    return (
        <Popover
            open={open}
            anchorEl={anchorEl}
            onClose={handleClose}
            anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
            PaperProps={{
                sx: {
                    borderRadius: '12px',
                    boxShadow: '0 10px 30px -10px rgba(0,0,0,0.15)',
                    border: '1px solid #f1f5f9',
                }
            }}
        >
            <Box sx={{ paddingY: 2, paddingX: 2, maxWidth: "600px", bgcolor: '#ffffff' }}>
                <Grid container gap={0}>
                    {filters?.map((filter, index) => {
                        const isDateField = filter?.field?.type === "date" || filter?.field?.type === "dateTime";

                        const commonInputSx = {
                            bgcolor: '#f8fafc',
                            borderRadius: '8px',
                            '& .MuiOutlinedInput-notchedOutline': {
                                borderColor: '#e2e8f0',
                                borderRadius: '8px',
                            },
                            '&:hover .MuiOutlinedInput-notchedOutline': {
                                borderColor: '#cbd5e1',
                            },
                            '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
                                borderColor: '#94a3b8',
                                borderWidth: '1px'
                            }
                        };

                        return (
                            <Grid key={`${filter.field.fieldName}-${index}`} container spacing={1.5} alignItems="center">
                                <Grid item xs={0.8}>
                                    <Chip size="small" label={index + 1} sx={{ bgcolor: '#f1f5f9', color: '#475569', fontWeight: 600 }} />
                                </Grid>
                                <Grid item xs={3.6}>
                                    <FormControl size="small" fullWidth>
                                        <InputLabel>Filter by</InputLabel>
                                        <Select
                                            value={filter.field || ''}
                                            onChange={(e) => handleFilterByChange(index, e.target.value)}
                                            sx={{
                                                ...commonInputSx,
                                                width: "100%",
                                                textAlign: 'left',
                                                '& .MuiSelect-select': {
                                                    textAlign: 'left',
                                                }
                                            }}
                                            label="Filter by"
                                        >
                                            {filterables?.map((column) => {
                                                const isDisabled = filters.some((f) => f.field?.fieldName === column.fieldName);
                                                return (
                                                    <MenuItem key={column.fieldName} value={column} disabled={isDisabled}>
                                                        {column.label}
                                                    </MenuItem>
                                                );
                                            })}
                                        </Select>
                                    </FormControl>
                                </Grid>

                                {!isDateField && (
                                    <Grid item xs={2.5}>
                                        <FormControl size="small" fullWidth>
                                            <InputLabel>Operator</InputLabel>
                                            <Select
                                                value={filter.operator || ''}
                                                onChange={(e) => handleOperatorChange(index, e.target.value)}
                                                defaultValue={"eq"}
                                                disabled={!filter.field || filter.field === ""}
                                                sx={{
                                                    ...commonInputSx,
                                                    width: "100%",
                                                    textAlign: 'left',
                                                    '& .MuiSelect-select': {
                                                        textAlign: 'left',
                                                    }
                                                }}
                                                label="Operator"
                                            >
                                                {filter?.field?.optionData?.operators?.map((op, idx) => (
                                                    <MenuItem key={idx} value={op}>{op}</MenuItem>
                                                ))}
                                            </Select>
                                        </FormControl>
                                    </Grid>
                                )}

                                {/* Value field */}
                                <Grid item xs={isDateField ? 6.5 : 4}>
                                    {isDateField ? (
                                        <></>
                                    ) : filter?.operator === 'in' ? (
                                        <Autocomplete
                                            multiple
                                            fullWidth
                                            options={filter?.field?.type === "enum"
                                                ? Object.entries(filter?.field?.valueMap || {}).map(([key, value]) => ({
                                                    key: key,
                                                    value: value
                                                }))
                                                : (filter?.field?.optionData?.values || referenceData[filter?.field?.optionData?.mappingKey] || []).filter(Boolean)
                                            }
                                            getOptionLabel={(option) =>
                                                filter?.field?.type === "enum"
                                                    ? option.value
                                                    : option[filter?.field?.optionData?.mappingKey || "value"] || ""
                                            }
                                            value={filter.value || []}
                                            onChange={(_, newValue) => handleFilterValueChange(index, newValue, referenceData[filter?.field?.optionData?.dataKey])}
                                            onFocus={filter?.field?.optionData?.apiEndPoint ? () => hanldeDropDownDatafetch(filter) : undefined}
                                            onInputChange={(e) => {
                                                if (filter?.field?.optionData?.apiEndPoint && e?.target?.value) {
                                                    dispatch(getReferenceData({
                                                        endPoint: filter?.field?.optionData?.apiEndPoint,
                                                        apiModule: filter?.field?.optionData?.apiModule,
                                                        dataKey: filter?.field?.optionData?.dataKey || "value",
                                                        params: {
                                                            searchField: filter?.field?.optionData?.mappingKey || "value",
                                                            searchTerm: e.target.value,
                                                            baseFilter: filter?.field?.optionData?.baseFilter || {},
                                                        },
                                                    }));
                                                }
                                            }}
                                            isOptionEqualToValue={(option, value) =>
                                                filter?.field?.type === "enum"
                                                    ? option.key === value?.key
                                                    : option[filter?.field?.optionData?.mappingKey || "value"] === value[filter?.field?.optionData?.mappingKey || "value"]
                                            }
                                            renderInput={(params) => (
                                                <TextField
                                                    {...params}
                                                    label="Values"
                                                    variant="outlined"
                                                    size="small"
                                                    multiline={false}
                                                    sx={{ ...commonInputSx, width: '100%' }}
                                                />
                                            )}
                                        />
                                    ) : filter.operator === 'eq' ? (
                                        <Autocomplete
                                            size="small"
                                            options={filter?.field?.type === "boolean"
                                                ? booleanValues
                                                : filter?.field?.type === "enum"
                                                    ? Object.entries(filter?.field?.valueMap || {}).map(([key, value]) => ({
                                                        key: key,
                                                        value: value
                                                    }))
                                                    : filter?.field?.optionData?.values || referenceData[filter?.field?.optionData?.dataKey] || []
                                            }
                                            fullWidth
                                            getOptionLabel={(option) =>
                                                filter?.field?.type === "enum"
                                                    ? option.value
                                                    : option[filter?.field?.optionData?.mappingKey || "value"] || ""
                                            }
                                            value={filter.value
                                                ? filter?.options?.find((option) =>
                                                    filter?.field?.type === "enum"
                                                        ? option.key === filter?.value
                                                        : option[filter?.field?.optionData?.mappingKey || "value"] === filter?.value) || null
                                                : null
                                            }
                                            onFocus={filter?.field?.optionData?.apiEndPoint ? () => hanldeDropDownDatafetch(filter) : undefined}
                                            onInputChange={filter?.field?.optionData?.apiEndPoint ? (e, value) => {
                                                if (e && e.target) {
                                                    dispatch(getReferenceData({
                                                        endPoint: filter?.field?.optionData?.apiEndPoint,
                                                        apiModule: filter?.field?.optionData?.apiModule,
                                                        dataKey: filter?.field?.optionData?.dataKey || "value",
                                                        params: {
                                                            searchField: filter?.field?.optionData?.mappingKey || "value",
                                                            searchTerm: e.target.value,
                                                            baseFilter: filter?.field?.optionData?.baseFilter || {},
                                                        }
                                                    }));
                                                }
                                            } : undefined}
                                            onChange={(_, newValue) => {
                                                handleFilterValueChange(
                                                    index,
                                                    filter?.field?.type === "enum"
                                                        ? (newValue ? newValue.key : '')
                                                        : (newValue ? newValue[filter?.field?.optionData?.mappingKey || "value"] : ''),
                                                    filter?.field?.type === "boolean"
                                                        ? booleanValues
                                                        : filter?.field?.type === "enum"
                                                            ? Object.entries(filter?.field?.valueMap || {}).map(([key, value]) => ({
                                                                key: key,
                                                                value: value
                                                            }))
                                                            : filter?.field?.optionData?.values || referenceData[filter?.field?.optionData?.dataKey] || []
                                                );
                                            }}
                                            renderInput={(params) => (
                                                <TextField
                                                    {...params}
                                                    label="Value"
                                                    variant="outlined"
                                                    size="small"
                                                    sx={{ ...commonInputSx, width: '100%' }}
                                                />
                                            )}
                                            isOptionEqualToValue={(option, value) =>
                                                filter?.field?.type === "enum"
                                                    ? option.key === value
                                                    : option[filter?.field?.optionData?.mappingKey || "value"] === value
                                            }
                                        />
                                    ) : (
                                        <TextField
                                            size="small"
                                            fullWidth
                                            label="Value"
                                            variant="outlined"
                                            value={filter.value || ''}
                                            onChange={(e) => handleFilterValueChange(index, e.target.value)}
                                            sx={{ ...commonInputSx, width: '100%' }}
                                        />
                                    )}
                                </Grid>

                                <Grid item xs={1}>
                                    <IconButton size="small" onClick={() => removeFilter(index)} sx={{ color: '#ef4444', '&:hover': { bgcolor: '#fee2e2' } }}>
                                        <RemoveCircleOutlineIcon fontSize="small" />
                                    </IconButton>
                                </Grid>
                                <Grid item xs={12} p={0}>
                                    <Divider sx={{ my: 0.5, borderColor: '#f1f5f9' }} />
                                </Grid>
                            </Grid>
                        );
                    })}
                    <Grid item xs={12} sx={{ mt: 1 }}>
                        <Grid container justifyContent={"space-between"}>
                            <Grid item>
                                <Grid container spacing={1}>
                                    <Grid item>
                                        <Button
                                            size='small'
                                            disabled={filters.length >= filterables.length}
                                            sx={{
                                                borderRadius: '8px',
                                                textTransform: 'none',
                                                fontWeight: 600,
                                                padding: '4px 12px',
                                            }}
                                            onClick={addNewFilter}>
                                            + Add
                                        </Button>
                                    </Grid>
                                    <Grid item>
                                        <Button
                                            size='small'
                                            color="inherit"
                                            sx={{
                                                borderRadius: '8px',
                                                textTransform: 'none',
                                                fontWeight: 500,
                                                color: '#64748b',
                                                padding: '4px 12px',
                                                '&:hover': { bgcolor: '#f1f5f9' }
                                            }}
                                            onClick={clearFilters}>
                                            Clear All
                                        </Button>
                                    </Grid>
                                </Grid>
                            </Grid>
                            <Grid mr={4} item>
                                <Button
                                    variant='contained'
                                    size='small'
                                    disableElevation
                                    sx={{
                                        borderRadius: '8px',
                                        textTransform: 'none',
                                        fontWeight: 600,
                                        padding: '4px 20px',
                                        boxShadow: '0 4px 12px rgba(0, 0, 0, 0.08)',
                                        '&:hover': {
                                            transform: 'translateY(-1px)',
                                            boxShadow: '0 6px 16px rgba(0, 0, 0, 0.12)'
                                        }
                                    }}
                                    onClick={hanldeFilterApply}>
                                    Apply
                                </Button>
                            </Grid>
                        </Grid>
                    </Grid>
                </Grid>
            </Box>
        </Popover>
    );
};

export default FilterPopover;