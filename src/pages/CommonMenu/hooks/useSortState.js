import { useState } from 'react';

/**
 * Custom hook to manage sort state and operations
 * @param {Function} onSortChange - Callback function to execute when sort changes
 * @returns {Object} Sort state and handlers
 */
export const useSortState = (onSortChange) => {
    const [sortField, setSortField] = useState(null);
    const [sortOrder, setSortOrder] = useState(null);
    const [anchorElSort, setAnchorElSort] = useState(null);

    const handleOpenSortPopover = (event) => {
        setAnchorElSort(event.currentTarget);
    };

    const handleCloseSortPopover = () => {
        setAnchorElSort(null);
    };

    const handleSortChange = (field, order) => {
        setSortField(field);
        setSortOrder(order);
        onSortChange(field, order);
        handleCloseSortPopover();
    };

    const resetSort = () => {
        setSortField(null);
        setSortOrder(null);
    };

    return {
        sortField,
        sortOrder,
        anchorElSort,
        setSortField,
        setSortOrder,
        handleOpenSortPopover,
        handleCloseSortPopover,
        handleSortChange,
        resetSort
    };
};
