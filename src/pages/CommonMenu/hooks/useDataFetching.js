import { useState, useEffect, useRef } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useLocation, useNavigate } from 'react-router-dom';
import {
    clearCommonMenuData,
    getCommonMenuData,
    getCommonMenuCount,
    getRedirectDataByID
} from 'container/commonMenuContainer/slice';


export const useDataFetching = (menuConfig, params = {}) => {
    const dispatch = useDispatch();
    const location = useLocation();
    const navigate = useNavigate();

    const {
        searchField,
        searchTerm,
        sortField,
        sortOrder,
        filters,
        filteritems
    } = params;

    const menuKey = menuConfig?.menuKey || menuConfig?.routerConfigs?.path;
    const menuState = useSelector((state) => state.commonMenu?.menus?.[menuKey] || { data: [], count: 0, loading: false, searchAfter: null, error: null });

    const tableData = menuState.data;
    const dataCount = menuState.count;
    const error = menuState.error;
    const loading = useSelector((state) => state.commonMenu?.loading);

    const [page, setPage] = useState(1);
    const [limit] = useState(20);
    const [isRedirected, setIsRedirected] = useState(false);
    const [doDrawerOpen, setDoDrawerOpen] = useState(false);
    const [toggle, setToggle] = useState(true);

    const baseFilter = menuConfig?.baseFilter || null;
    const defaultSort = menuConfig?.defaultSort || null;

    const isInitialMount = useRef(true);

    // ----------------helper function to format filters
    const formatFilters = (filtersArray) => {
        if (!filtersArray || filtersArray.length === 0 || !filtersArray[0]?.value) {
            return null;
        }

        return filtersArray
            .filter(filter => filter.value !== null && filter.value !== '' && filter.field)
            .map(filter => ({
                ...filter,
                field: filter.field.fieldName,
                fieldType: filter.field.type,
                value: Array.isArray(filter.value) && filter.value.every(item => typeof item === 'object')
                    ? filter.value.map(item => item[filter?.field?.optionData?.key] || item)
                    : filter.value,
            }));
    };

    // ----------------helper function to build params
    const buildParams = (additionalParams = {}) => {
        const params = {
            size: limit,
            skip: (page - 1) * limit,
            ...additionalParams
        };

        if (baseFilter) {
            params.baseFilter = baseFilter;
        }
        if (defaultSort && !params.sortField) {
            params.sortField = defaultSort?.sortField;
            params.sortOrder = defaultSort?.sortOrder;
        }

        return params;
    };

    // ----------------handle clear/reset
    const handleClear = () => {
        navigate({ pathname: location.pathname });
        dispatch(clearCommonMenuData({ menuKey }));
    };

    // ----------------Initial fetch effect
    useEffect(() => {
        dispatch(clearCommonMenuData({ menuKey }));
        setPage(1);

        const queryParams = new URLSearchParams(location.search);
        const stateParam = queryParams.get('state');
        let params = buildParams();

        if (stateParam) {
            try {
                const state = JSON.parse(decodeURIComponent(stateParam));

                // ----------------Handle redirect by ID
                if (state?.isById && state?.id) {
                    const cleanedEndPoint = menuConfig?.apiEndPoint?.startsWith('/')
                        ? menuConfig?.apiEndPoint.substring(1)
                        : menuConfig?.apiEndPoint;

                    dispatch(getRedirectDataByID({ index: cleanedEndPoint, id: state?.id }));
                    setIsRedirected(true);
                    setDoDrawerOpen(state?.doDrawerOpen);
                    return;
                }

                // ----------------Handle redirect with filters
                if (state?.item) {
                    params.filters = state.item;
                    params.apiType = state.apiType;
                }

                setIsRedirected(true);
                setDoDrawerOpen(state?.doDrawerOpen);

                dispatch(
                    getCommonMenuData({
                        apiModule: menuConfig?.apiModule,
                        endPoint: menuConfig?.apiEndPoint,
                        menuKey,
                        params,
                        tableStructure: menuConfig?.tableStructure,
                        drawerConfigs: menuConfig?.drawerConfigs,
                    })
                );
                dispatch(
                    getCommonMenuCount({
                        apiModule: menuConfig?.apiModule,
                        endPoint: menuConfig?.apiEndPoint,
                        menuKey,
                        params,
                    })
                );
            } catch (error) {
                console.error('Failed to parse state parameter:', error);
            }
            return;
        }

        dispatch(
            getCommonMenuData({
                apiModule: menuConfig?.apiModule,
                endPoint: menuConfig?.apiEndPoint,
                menuKey,
                params,
                tableStructure: menuConfig?.tableStructure,
                drawerConfigs: menuConfig?.drawerConfigs,
            })
        );
        dispatch(
            getCommonMenuCount({
                apiModule: menuConfig?.apiModule,
                endPoint: menuConfig?.apiEndPoint,
                menuKey,
                params,
            })
        );

    }, [menuKey, location.search, toggle]);

    // ----------------get data when page changes
    useEffect(() => {
        if (isInitialMount.current) {
            isInitialMount.current = false;
            return;
        }

        const formattedFilters = formatFilters(filters);
        const params = buildParams({
            searchField: searchField?.fieldName,
            searchTerm: searchTerm,
            sortField: sortField,
            sortOrder: sortOrder,
            filters: formattedFilters,
        });

        dispatch(clearCommonMenuData({ menuKey }));
        dispatch(
            getCommonMenuData({
                apiModule: menuConfig?.apiModule,
                endPoint: menuConfig?.apiEndPoint,
                menuKey,
                params,
                tableStructure: menuConfig?.tableStructure,
                drawerConfigs: menuConfig?.drawerConfigs,
            })
        );
        dispatch(
            getCommonMenuCount({
                apiModule: menuConfig?.apiModule,
                endPoint: menuConfig?.apiEndPoint,
                menuKey,
                params,
            })
        );
    }, [page]);

    // ----------------handle page change
    const handlePageChange = (event, value) => {
        setPage(value);
    };

    // ----------------fetch data with custom params
    const fetchData = (customParams = {}) => {
        const params = buildParams(customParams);

        dispatch(clearCommonMenuData({ menuKey }));
        setPage(1);

        dispatch(
            getCommonMenuData({
                apiModule: menuConfig?.apiModule,
                endPoint: menuConfig?.apiEndPoint,
                menuKey,
                params,
                tableStructure: menuConfig?.tableStructure,
                drawerConfigs: menuConfig?.drawerConfigs,
            })
        );
        dispatch(
            getCommonMenuCount({
                apiModule: menuConfig?.apiModule,
                endPoint: menuConfig?.apiEndPoint,
                menuKey,
                params,
            })
        );
    };

    const refetch = () => {
        setToggle(!toggle);
    };

    return {
        tableData,
        dataCount,
        error,
        loading,
        page,
        limit,
        isRedirected,
        doDrawerOpen,
        setPage,
        setIsRedirected,
        setDoDrawerOpen,
        handlePageChange,
        fetchData,
        handleClear,
        refetch,
        formatFilters,
        buildParams
    };
};
