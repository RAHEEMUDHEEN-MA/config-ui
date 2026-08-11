import React, { useEffect, useMemo, useState } from 'react';
import { Box, Grid, Typography } from '@mui/material';
import { useDispatch } from 'react-redux';
import { clearDrawerData, getCommonMenuDataByID } from 'container/commonMenuContainer/slice';

import { useSearchState } from '../../hooks/useSearchState';
import { useSortState } from '../../hooks/useSortState';
import { useFilterState } from '../../hooks/useFilterState';
import { useDataFetching } from '../../hooks/useDataFetching';

import SearchBar from './SearchBar';
import TableToolbar from './TableToolbar';
import DataTable from './DataTable';
import TableFooter from './TableFooter';
import MenuTableModals from './MenuTableModals';



const MenuTable = ({ menuConfig }) => {

    const dispatch = useDispatch();

    // ========== Configuration Parsing ==========

    const columns = useMemo(
        () => menuConfig?.tableStructure?.columns || [],
        [menuConfig]
    );

    const sortables = useMemo(
        () =>
            (menuConfig?.tableStructure?.columns?.filter(col => col.isSortable) || []).length > 0
                ? menuConfig.tableStructure.columns.filter(col => col.isSortable)
                : (menuConfig?.drawerConfigs?.items?.filter(col => col.isSortable) || []).length > 0
                    ? menuConfig.drawerConfigs.items.filter(col => col.isSortable)
                    : menuConfig?.drawerConfigs?.tabs?.[0]?.items?.filter(col => col.isSortable) || [],
        [menuConfig]
    );

    const filteritems = useMemo(() =>
        menuConfig?.drawerConfigs?.filters ||
        menuConfig?.drawerConfigs?.tabs?.[0]?.items ||
        menuConfig?.drawerConfigs?.items || [],
        [menuConfig]
    );

    const filterables = useMemo(
        () => filteritems?.filter((col) => col.isFilterable) || [],
        [filteritems]
    );

    const createForm = useMemo(() => ({
        isCreatable:
            menuConfig?.tableStructure?.createForm?.enabled === true &&
            menuConfig?.tableStructure?.createForm?.formId &&
            menuConfig?.tableStructure?.createForm?.buttonLabel,
        buttonLabel: menuConfig?.tableStructure?.createForm?.buttonLabel,
        buttonIcon: menuConfig?.tableStructure?.createForm?.buttonIcon,
        formId: menuConfig?.tableStructure?.createForm?.formId,
        items: menuConfig?.tableStructure?.createForm?.items || menuConfig?.drawerConfigs?.items || menuConfig?.drawerConfigs?.tabs?.[0]?.items || [],
        apiEndPoint: menuConfig?.apiEndPoint,
        apiType: menuConfig?.apiType,
        menuConfig: menuConfig
    }), [menuConfig]);

    // ========== State Management ==========
    const [tableHeight, setTableHeight] = useState(window.innerHeight - 125);
    const [open, setOpen] = useState(false);
    const [selectedRow, setSelectedRow] = useState(null);
    const [drawerType, setDrawerType] = useState(null);

    // ========== Custom Hooks ==========

    // Search Hook
    const searchState = useSearchState(columns, (term) => {
        handleSearch(term);
    });

    // Sort Hook
    const sortState = useSortState((field, order) => {
        handleSort(field, order);
    });

    // Filter Hook
    const filterState = useFilterState((formattedFilters) => {
        handleFilterApply(formattedFilters);
    });

    // Data Fetching Hook
    const dataFetchingState = useDataFetching(menuConfig, {
        searchField: searchState.searchField,
        searchTerm: searchState.searchTerm,
        sortField: sortState.sortField,
        sortOrder: sortState.sortOrder,
        filters: filterState.filters,
        filteritems
    });

    // ========== Event Handlers ==========

    const handleSearch = (term) => {
        if (dataFetchingState.handleClear && window.location.search !== "") {
            dataFetchingState.handleClear();
        }
        sortState.resetSort();

        const formattedFilters = dataFetchingState.formatFilters(filterState.filters);
        const params = {
            size: 20,
            searchField: searchState.searchField?.fieldName,
            searchTerm: term,
            filters: formattedFilters,
        };

        dataFetchingState.fetchData(params);
    };

    const handleSort = (field, order) => {
        const formattedFilters = dataFetchingState.formatFilters(filterState.filters);
        const params = {
            size: dataFetchingState.limit,
            filters: formattedFilters,
            sortField: field,
            sortOrder: order,
        };

        dataFetchingState.fetchData(params);
    };

    const handleFilterApply = (formattedFilters) => {
        const params = {
            filters: formattedFilters,
            size: 20
        };

        searchState.setSearchTerm("");
        sortState.resetSort();
        dataFetchingState.fetchData(params);
    };

    const handleRefetch = () => {
        const formattedFilters = dataFetchingState.formatFilters(filterState.filters);
        const params = {
            size: dataFetchingState.limit,
            searchField: searchState.searchField?.fieldName,
            searchTerm: searchState.searchTerm,
            filters: formattedFilters,
            sortField: sortState.sortField,
            sortOrder: sortState.sortOrder
        };
        dataFetchingState.fetchData(params);
    }

    const handleRowClick = (row) => {

        setDrawerType(menuConfig?.drawerConfigs?.type || 'default');

        if (menuConfig?.drawerConfigs?.fetchById) {
            dispatch(getCommonMenuDataByID({
                apiModule: menuConfig.apiModule,
                index: menuConfig.apiEndPoint,
                id: row.id,
                apiType: menuConfig.apiType
            }));
        }

        setSelectedRow(row);
        setOpen(true);
    };

    const handleCloseDrawer = () => {
        dispatch(clearDrawerData());
        setOpen(false);
        setSelectedRow(null);
    };

    // ========== Effects ==========

    //------- Table height handler--------------
    useEffect(() => {
        const handleResize = () => {
            setTableHeight(window.innerHeight - 125);
        };
        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, []);

    //---------- Handle redirected drawer opening----------
    useEffect(() => {
        if (dataFetchingState.isRedirected && dataFetchingState.doDrawerOpen && dataFetchingState.tableData?.length > 0) {
            handleRowClick(dataFetchingState.tableData[0]);
            dataFetchingState.setIsRedirected(false);
            dataFetchingState.setDoDrawerOpen(false);
        }
    }, [dataFetchingState.tableData]);

    //---------- Reset Filter and Sort on Menu Change ----------
    useEffect(() => {
        sortState.resetSort();
        filterState.resetFilters();
        setOpen(false);
        setSelectedRow(null);
    }, [menuConfig?.menuKey]);


    //---------- Invalid config check----------
    if (!menuConfig || !menuConfig?.tableStructure || !menuConfig?.tableStructure?.columns || menuConfig?.tableStructure?.columns?.length === 0) {
        return (
            <Box
                sx={{
                    display: 'flex',
                    justifyContent: 'center',
                    alignItems: 'center',
                    width: '100%',
                    height: '80vh',
                }}
            >
                <Typography sx={{ color: "orange" }} variant="body1" color="initial">
                    Invalid menu config or unexpected error occurred ⚠️
                </Typography>
            </Box>
        );
    }

    return (
        <>
            <Box
                sx={{
                    display: 'flex',
                    flexDirection: 'column',
                    height: tableHeight,
                    minHeight: { xs: '570px', sm: '300px' },
                }}
            >
                {(columns.some(col => col.isSearchParam) || filterables.length > 0 || sortables.length > 0 || createForm.isCreatable) && (
                    <Grid
                        container
                        spacing={{ xs: 1, sm: 2 }}
                        sx={{
                            marginBottom: 1,
                            alignItems: 'center',
                            justifyContent: 'space-between',
                            flexWrap: { xs: 'wrap', sm: 'nowrap' },
                            minHeight: '70px',
                            flexShrink: 0,
                        }}
                    >
                        {/* Searc----------h Bar */}
                        <SearchBar
                            searchField={searchState.searchField}
                            onSearchFieldChange={searchState.handleSearchFieldChange}
                            searchTerm={searchState.searchTerm}
                            onSearchChange={searchState.handleSearchChange}
                            columns={columns}
                            loading={dataFetchingState.loading}
                        />

                        {/*-------- Toolbar Filter, Sort, button---------- */}
                        <TableToolbar
                            filterables={filterables}
                            sortables={sortables}
                            createForm={createForm}
                            filterState={filterState}
                            sortState={sortState}
                            columns={columns}
                            filteritems={filteritems}
                            onRefresh={handleRefetch}
                        />
                    </Grid>
                )}

                {/*-------- Data Table---------- */}
                <Box sx={{ flex: 1, overflow: 'hidden' }}>
                    <DataTable
                        columns={columns}
                        tableData={dataFetchingState.tableData}
                        loading={dataFetchingState.loading}
                        onRowClick={menuConfig?.drawerConfigs && handleRowClick}
                        searchTerm={searchState.searchTerm}
                        searchField={searchState.searchField}
                        showIndex={menuConfig?.tableStructure?.showIndex || false}
                        currentPage={dataFetchingState.page}
                        pageSize={dataFetchingState.limit}
                    />
                </Box>

                {/*-------- Footer---------- */}
                <TableFooter
                    dataCount={dataFetchingState.dataCount}
                    page={dataFetchingState.page}
                    limit={dataFetchingState.limit}
                    onPageChange={dataFetchingState.handlePageChange}
                />
            </Box>

            {/*-------- Modals and Drawers---------- */}
            <MenuTableModals
                drawerType={drawerType}
                open={open}
                selectedRow={selectedRow}
                menuConfig={menuConfig}
                onCloseDrawer={handleCloseDrawer}
                onRefresh={handleRefetch}
            />
        </>
    );
};

export default MenuTable;
