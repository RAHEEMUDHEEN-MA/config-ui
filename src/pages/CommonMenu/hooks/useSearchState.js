import { useState, useMemo, useEffect } from 'react';
import useDebounce from './useDebounce';
// import useDebounce from 'hooks/useDebounce';

/**
 * Custom hook to manage search state and operations
 * @param {Array} columns - Table columns configuration
 * @param {Function} onSearch - Callback function to execute search
 * @returns {Object} Search state and handlers
 */
export const useSearchState = (columns, onSearch) => {
    // Find the first searchable column as default
    const defaultSearchField = useMemo(
        () => columns?.length > 0 ? columns.find((col) => col.isSearchParam) : null,
        [columns]
    );

    const [searchField, setSearchField] = useState(defaultSearchField);
    const [searchTerm, setSearchTerm] = useState('');

    useEffect(() => {
        setSearchField(defaultSearchField);
        setSearchTerm("");
    }, [defaultSearchField]);


    // Debounced search function
    const debouncedSearch = useDebounce(onSearch, 250);

    const handleSearchFieldChange = (event) => {
        setSearchField(event.target.value);
        setSearchTerm("");
        onSearch("");
    };

    const handleSearchChange = (event) => {
        const term = event.target.value;
        setSearchTerm(term);
        debouncedSearch(term);
    };

    const resetSearch = () => {
        setSearchField(defaultSearchField);
        setSearchTerm('');
    };

    return {
        searchField,
        searchTerm,
        setSearchField,
        setSearchTerm,
        handleSearchFieldChange,
        handleSearchChange,
        resetSearch
    };
};
