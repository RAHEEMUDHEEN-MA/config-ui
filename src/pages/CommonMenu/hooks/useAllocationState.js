import { useState } from 'react';

/**
 * Custom hook to manage allocation state and operations
 * @returns {Object} Allocation state and handlers
 */
export const useAllocationState = () => {
    const [selectedItems, setSelectedItems] = useState([]);
    const [selectedAllocationModalOpen, setSelectedAllocationModalOpen] = useState(false);
    const [bulkAllocationModalOpen, setBulkAllocationModalOpen] = useState(false);

    const handleCheckClick = (event, row) => {
        setSelectedItems((prevSelected) => {
            if (event.target.checked) {
                return [...prevSelected, row];
            } else {
                return prevSelected.filter((selectedRow) => selectedRow !== row);
            }
        });
    };

    const isSelected = (row) => selectedItems.includes(row);

    const handleClearSelection = () => {
        setSelectedItems([]);
    };

    const openSelectedAllocationModal = () => {
        setSelectedAllocationModalOpen(true);
    };

    const openBulkAllocationModal = () => {
        setBulkAllocationModalOpen(true);
    };

    const closeAllocationModals = () => {
        setSelectedAllocationModalOpen(false);
        setBulkAllocationModalOpen(false);
    };

    const resetAllocation = () => {
        setSelectedItems([]);
        closeAllocationModals();
    };

    return {
        selectedItems,
        selectedAllocationModalOpen,
        bulkAllocationModalOpen,
        setSelectedItems,
        handleCheckClick,
        isSelected,
        handleClearSelection,
        openSelectedAllocationModal,
        openBulkAllocationModal,
        closeAllocationModals,
        resetAllocation
    };
};
