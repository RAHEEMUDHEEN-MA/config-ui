import React from 'react';
import {
    Grid,
    Box,
    TextField,
    InputAdornment,
    FormControl,
    InputLabel,
    Select,
    MenuItem,
    CircularProgress
} from '@mui/material';
import SearchIcon from '@mui/icons-material/Search';


const SearchBar = ({
    searchField,
    onSearchFieldChange,
    searchTerm,
    onSearchChange,
    columns,
    loading
}) => {
    const searchableColumns = columns?.filter((column) => column.isSearchParam) || [];

    if (searchableColumns.length === 0) {
        return <Box></Box>;
    }

    return (
        <Grid
            item
            xs={12}
            sm={6}
            md={5}
            sx={{
                minWidth: { xs: '100%', sm: 'auto' },
                display: 'flex',
            }}
        >
            <Grid
                item
                xs={4}
                sm={4}
                md={3}
            >
                <FormControl fullWidth>
                    <InputLabel>Search by</InputLabel>
                    <Select
                        value={searchField}
                        onChange={onSearchFieldChange}
                        sx={{
                            bgcolor: 'brand.surfaceHover',
                            borderTopRightRadius: { xs: '999px', sm: '0px' },
                            borderBottomRightRadius: { xs: '999px', sm: '0px' },
                            borderTopLeftRadius: '999px',
                            borderBottomLeftRadius: '999px',
                            fontSize: '0.875rem',
                            fontWeight: 500,
                            color: 'brand.textPrimary',
                            '& .MuiOutlinedInput-notchedOutline': {
                                borderTopRightRadius: { xs: '999px', sm: '0px' },
                                borderBottomRightRadius: { xs: '999px', sm: '0px' },
                                borderRight: { sm: 0 },
                                borderColor: 'brand.border',
                            },
                            '&:hover .MuiOutlinedInput-notchedOutline': {
                                borderColor: 'brand.borderHover',
                            },
                            '& .MuiOutlinedInput-root': {
                                paddingRight: '0px',
                                boxShadow: 'none',
                                height: { xs: '40px', sm: '42px' }
                            },
                            '& .MuiInputBase-input': {
                                padding: "10px 14px",
                                paddingLeft: '20px',
                            }
                        }}
                        label="Search by"
                    >
                        {searchableColumns.map((column, index) => (
                            <MenuItem key={index} value={column}>
                                {column.label}
                            </MenuItem>
                        ))}
                    </Select>
                </FormControl>
            </Grid>

            <Grid
                item
                xs={8}
                sm={8}
                md={8}
            >
                <TextField
                    fullWidth
                    variant="outlined"
                    value={searchTerm}
                    placeholder={`Search ${searchField?.label}`}
                    onChange={onSearchChange}
                    InputProps={{
                        sx: {
                            bgcolor: 'brand.surface',
                            borderTopLeftRadius: { xs: '999px', sm: '0px' },
                            borderBottomLeftRadius: { xs: '999px', sm: '0px' },
                            borderTopRightRadius: '999px',
                            borderBottomRightRadius: '999px',
                            fontSize: '0.875rem',
                            color: 'brand.textPrimary',
                            '& .MuiOutlinedInput-notchedOutline': {
                                borderTopLeftRadius: { xs: '999px', sm: '0px' },
                                borderBottomLeftRadius: { xs: '999px', sm: '0px' },
                                borderColor: 'brand.border',
                            },
                            '&:hover .MuiOutlinedInput-notchedOutline': {
                                borderColor: 'brand.borderHover',
                            },
                            '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
                                borderColor: 'brand.textLightMuted',
                                borderWidth: '1px',
                            },
                            '& .MuiOutlinedInput-root': {
                                paddingRight: '0px',
                                boxShadow: 'none',
                                height: { xs: '40px', sm: '42px' }
                            },
                            '& .MuiInputBase-input': {
                                padding: "10px 14px",
                                paddingRight: '20px',
                            }
                        },
                        startAdornment: (
                            <InputAdornment position="start">
                                <SearchIcon sx={{ color: '#94a3b8', fontSize: '1.25rem' }} />
                            </InputAdornment>
                        ),
                        endAdornment: loading && searchTerm ? (
                            <InputAdornment position="end">
                                <CircularProgress color="inherit" size={14} />
                            </InputAdornment>
                        ) : null,
                    }}
                />
            </Grid>
        </Grid>
    );
};

export default SearchBar;
