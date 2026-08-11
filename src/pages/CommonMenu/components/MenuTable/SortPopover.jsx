import React from 'react';
import {
    Popover,
    Box,
    MenuItem,
    Typography
} from '@mui/material';

const SortPopover = ({
    anchorEl,
    onClose,
    sortables,
    sortField,
    sortOrder,
    onSortChange
}) => {
    const open = Boolean(anchorEl);

    const handleSortClick = (field, order) => {
        onSortChange(field, order);
    };

    return (
        <Popover
            open={open}
            anchorEl={anchorEl}
            onClose={onClose}
            anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
            PaperProps={{
                sx: {
                    borderRadius: 2,
                    boxShadow: '0 4px 12px rgba(0, 0, 0, 0.1)',
                },
            }}
        >
            <Box
                sx={{
                    padding: { xs: 1.5, sm: 2 },
                    minWidth: { xs: '150px', sm: '190px' },
                    maxHeight: '300px',
                    overflowY: 'auto',
                }}
            >
                {sortables?.filter((col) => col.isSortable).map((column) => [
                    <MenuItem
                        key={`${column.fieldName}-asc`}
                        onClick={() => handleSortClick(column.fieldName, 'asc')}
                        sx={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: 1,
                            py: 0.75,
                            borderRadius: 1,
                            bgcolor: sortField === column.fieldName && sortOrder === 'asc'
                                ? 'rgba(217, 217, 217, 0.5)'
                                : 'inherit',
                            '&:hover': { bgcolor: 'grey.100' },
                        }}
                    >
                        {/* <IconSortAscending size={18} stroke={1.5} /> */}
                        <Typography variant="body2">{column.label} (Asc)</Typography>
                    </MenuItem>,
                    <MenuItem
                        key={`${column.fieldName}-desc`}
                        onClick={() => handleSortClick(column.fieldName, 'desc')}
                        sx={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: 1,
                            py: 0.75,
                            bgcolor: sortField === column.fieldName && sortOrder === 'desc'
                                ? 'grey.200'
                                : 'inherit',
                            '&:hover': { bgcolor: 'grey.100' },
                        }}
                    >
                        {/* <IconSortDescending size={18} stroke={1.5} /> */}
                        <Typography variant="body2">{column.label} (Desc)</Typography>
                    </MenuItem>,
                ])}
            </Box>
        </Popover>
    );
};

export default SortPopover;
