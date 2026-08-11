import { clearReferenceData, getReferenceData } from 'container/ReferenceDataContainer/slice';
import { useState } from 'react';
import { useDispatch } from 'react-redux';

export const useFilterState = (onFilterApply) => {
    const dispatch = useDispatch();

    const [filters, setFilters] = useState([{ field: '', value: null }]);
    const [activeFilterCount, setActiveFilterCount] = useState(0);
    const [activeFilters, setActiveFilters] = useState(null);
    const [anchorElFilter, setAnchorElFilter] = useState(null);

    const handleOpenFilterPopover = (event) => {
        setAnchorElFilter(event.currentTarget);
    };

    const handleCloseFilterPopover = () => {
        setAnchorElFilter(null);
    };

    const handleFilterByChange = (index, field) => {
        dispatch(clearReferenceData({ dataKey: field?.optionData?.dataKey }));
        const isDateField = field?.type === "date" || field?.type === "dateTime";

        setFilters((prev) =>
            prev.map((filter, i) =>
                i === index
                    ? {
                        ...filter,
                        field,
                        operator: isDateField ? undefined : 'eq',
                        value: null,
                        // value: isDateField ? { gte: dayjs().format('YYYY-MM-DD'), lte: dayjs().format('YYYY-MM-DD') } : null,
                    }
                    : filter
            )
        );
    };

    const handleOperatorChange = (index, operator) => {
        try {
            setFilters((prev) =>
                prev.map((filter, i) =>
                    i === index ? { ...filter, value: null, operator } : filter
                )
            );
        } catch (error) {
            console.error("Error in handleOperatorChange:", error);
        }
    };

    const handleDropDownDataFetch = (filter) => {
        const endPoint = filter?.field?.optionData?.apiEndPoint;
        const apiModule = filter?.field?.optionData?.apiModule;
        const dataKey = filter?.field?.optionData?.dataKey;
        if (endPoint) {
            dispatch(getReferenceData({
                endPoint,
                apiModule,
                dataKey,
                params: {
                    size: 50,
                    baseFilter: filter?.field?.optionData?.baseFilter || null,
                },
            }));
        }
    };

    const handleFilterValueChange = (index, value, optionData) => {
        setFilters((prev) =>
            prev.map((filter, i) =>
                i === index
                    ? {
                        ...filter,
                        value,
                        ...(optionData && { options: optionData })
                    }
                    : filter
            )
        );
    };

    const addNewFilter = () => {
        setFilters((prev) => [...prev, { field: '', operator: '', value: '' }]);
    };

    const removeFilter = (index) => {
        setFilters((prev) => {
            const updatedFilters = prev.filter((_, i) => i !== index);
            return updatedFilters.length > 0 ? updatedFilters : [{ field: '', operator: '', value: '' }];
        });
    };

    const handleFilterApply = () => {
        let formattedFilters = filters
            .filter(filter => {
                const isDateField = filter.field?.type === "date" || filter.field?.type === "dateTime";
                if (isDateField) {
                    return filter.value && (filter.value.gte || filter.value.lte);
                } else {
                    return filter.value !== null && filter.value !== '' && filter.field;
                }
            })
            .map(filter => {
                const isDateField = filter.field?.type === "date" || filter.field?.type === "dateTime";
                return {
                    field: filter.field.fieldName,
                    fieldType: filter.field.type,
                    ...(isDateField
                        ? { value: filter.value }
                        : {
                            operator: filter.operator,
                            value: Array.isArray(filter.value) && filter.value.every(item => typeof item === 'object')
                                ? filter.value.map(item => item[filter?.field?.optionData?.key] || item)
                                : filter.value
                        })
                };
            });

        if (formattedFilters.length === 0) {
            console.warn("No valid filters to apply.");
            return;
        }

        setActiveFilterCount(formattedFilters?.length);
        setActiveFilters(formattedFilters);
        onFilterApply(formattedFilters);
        handleCloseFilterPopover();
    };

    const clearFilters = (onClear) => {
        setFilters([{ field: '', value: null }]);
        setActiveFilterCount(0);
        setActiveFilters(null);
        onFilterApply([]);
        handleCloseFilterPopover();
        if (onClear) onClear();
    };

    const resetFilters = () => {
        setFilters([{ field: '', value: null }]);
        setActiveFilterCount(0);
        setActiveFilters(null);
    };

    return {
        filters,
        activeFilterCount,
        activeFilters,
        anchorElFilter,
        setFilters,
        setActiveFilterCount,
        setActiveFilters,
        handleOpenFilterPopover,
        handleCloseFilterPopover,
        handleFilterByChange,
        handleOperatorChange,
        handleDropDownDataFetch,
        handleFilterValueChange,
        addNewFilter,
        removeFilter,
        handleFilterApply,
        clearFilters,
        resetFilters
    };
};
