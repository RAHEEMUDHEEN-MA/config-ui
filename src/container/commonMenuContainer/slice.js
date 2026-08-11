
import { createSlice } from '@reduxjs/toolkit';
import { toast } from 'sonner';
// import { formatToTitle } from 'utils/formateCamelCaseString';

const commonMenuSlice = createSlice({
    name: 'commonMenu',
    initialState: {

        loading: false,
        error: null,
        menus: {},

        gettingCountloading: false,

        gettingDatabyId: false,
        dataById: null,
        updateDocbyIdSuccess: false,

        // fetchingData: false,
        // totalMenuData: [],
        // totalMenuDataCount: 0,

        // menuData: [],
        // menuDataCount: 0,
        // searchAfter: null,
    },
    reducers: {

        // ---------GET-------get common menu data---------
        getCommonMenuData: (state) => {
            state.loading = true;
            state.error = null;
        },
        getCommonMenuDataSuccess: (state, action) => {
            const menuKey = action?.metaPayLoad?.menuKey;
            if (!menuKey) {
                toast.warn('Missing menuKey in getCommonMenuDataSuccess', {
                    autoClose: 2000
                });
                state.loading = false;
                return;
            }

            if (!state.menus[menuKey]) {
                state.menus[menuKey] = {
                    data: [],
                    count: 0,
                    loading: false,
                    // searchAfter: null,
                    error: null
                };
            }

            const params = action.metaPayLoad?.params;
            const isPagination = !!(params?.fethcedDataCount > 0 || params?.searchAfter?.length > 0);

            let responseData = action.payload;
            if (responseData && responseData.data && Array.isArray(responseData.data)) {
                responseData = responseData.data;
            } else if (responseData && !Array.isArray(responseData)) {
                responseData = Object.keys(responseData)
                    .filter(key => !isNaN(key))
                    .map(key => responseData[key]);
            }
            responseData = Array.isArray(responseData) ? responseData : [];

            state.loading = false;
            state.menus[menuKey].loading = false;

            if (isPagination) {
                state.menus[menuKey].data = [...state.menus[menuKey].data, ...responseData];
            } else {
                state.menus[menuKey].data = responseData;
            }

            // state.menus[menuKey].count = action.payload.total || responseData.length;
            // state.menus[menuKey].searchAfter = action.payload.nextSearchAfter || action.payload.searchAfter;
        },
        getCommonMenuDataFail: (state, action) => {
            const menuKey = action.payload?.metaPayLoad?.menuKey;

            state.loading = false;
            state.error = action.payload;

            if (menuKey && state.menus[menuKey]) {
                state.menus[menuKey].loading = false;
                state.menus[menuKey].data = [];
                // state.menus[menuKey].count = 0;
                state.menus[menuKey].error = action.payload;
            }

            let errorMessage = action.payload.message || action.payload;
            errorMessage = typeof (errorMessage) == 'string' ? errorMessage : 'Menu Data Fetching Failed';
            toast.error(errorMessage, {
                autoClose: 2000
            });
        },

        // ---------GET------Get menu data count-----------------
        getCommonMenuCount: (state) => {
            state.gettingCountloading = true;
        },
        getCommonMenuCountSuccess: (state, action) => {
            const menuKey = action?.metaPayLoad?.menuKey;
            if (!menuKey) {
                state.gettingCountloading = false;
                return;
            }

            if (!state.menus[menuKey]) {
                state.menus[menuKey] = {
                    data: [],
                    count: 0,
                    loading: false,
                    error: null
                };
            }

            state.menus[menuKey].count = action.payload.count || 0;
            state.gettingCountloading = false;
        },
        getCommonMenuCountFail: (state, action) => {
            state.gettingCountloading = false;
            console.error('Failed to fetch count:', action.payload);
        },

        // ---------GET------Get menu data by ID-----------------
        getCommonMenuDataByID: (state) => {
            state.gettingDatabyId = true;
            state.error = null;
            state.updateDocbyIdSuccess = false
        },
        getCommonMenuDataByIDSuccess: (state, action) => {
            state.gettingDatabyId = false;
            state.dataById = action.payload.data || action.payload
        },
        getCommonMenuDataByIDFail: (state, action) => {
            state.gettingDatabyId = false;
            state.error = action.payload;
            toast.error('getting Data By Id is failed', {
                autoClose: 2000
            });
        },

        // --------PUT---create common data ----------
        createCommonMenuData: (state) => {
            state.loading = true;
            state.error = null;
        },
        createCommonMenuDataSuccess: (state, action) => {
            const newData = action?.payload?.data || action?.payload;
            const menuKey = action?.payload?.metaPayLoad?.menuKey || action?.metaPayLoad?.menuKey;

            if (menuKey && state.menus[menuKey]) {
                if (Array.isArray(state.menus[menuKey].data)) {
                    state.menus[menuKey].data.unshift(newData);
                }
                state.menus[menuKey].count += 1;
            }

            state.loading = false;
            toast.success('Data created successfully');
        },
        createCommonMenuDataFail: (state, action) => {
            state.loading = false;
            state.error = action.payload;
            toast.error('Data creation failed', {
                autoClose: 2000
            });
        },

        // --------PATCH-----edit common-data index-specific-----------
        updateCommonMenuDataByID: (state) => {
            state.loading = true;
            state.error = null;
        },
        updateCommonMenuDataByIDSuccess: (state, action) => {

            toast.success('Data updated successfully');
            const apiResponse = action?.payload?.data || {};
            const { menuKey, data, id } = action?.metaPayLoad || {};

            const updatedId = id || apiResponse.id || apiResponse.name;

            if (!updatedId) {
                toast.warn('Missing or invalid updatedId in updateCommonMenuDataByIDSuccess');
                state.loading = false;
                return;
            }

            state.dataById = {
                ...state.dataById,
                ...data,
                ...apiResponse,
            }

            if (!menuKey || !state.menus[menuKey]) {
                toast.warn('Missing or invalid menuKey in updateCommonMenuDataByIDSuccess');
                state.loading = false;
                return;
            }

            const menuState = state.menus[menuKey];
            const dataIndex = menuState.data.findIndex((item) => (item.id || item.name) === updatedId);

            if (dataIndex !== -1) {
                menuState.data[dataIndex] = {
                    ...menuState.data[dataIndex],
                    ...data,
                    ...apiResponse,
                };
            }

            state.loading = false;
        },
        updateCommonMenuDataByIDFail: (state, action) => {
            state.loading = false;
            state.error = action.payload;
            toast.error('Data Updation failed', {
                autoClose: 2000
            });
        },

        //---------DELETE---------- delete common data-------
        deleteCommonMenuDataByID: (state) => {
            state.loading = true;
            state.error = null;
        },
        deleteCommonMenuDataByIDSuccess: (state, action) => {
            const deletedId = action?.payload?.id || action?.payload?.name;
            const menuKey = action?.payload?.metaPayLoad?.menuKey;

            if (menuKey && state.menus[menuKey]) {
                state.menus[menuKey].data = state.menus[menuKey].data.filter(
                    (item) => (item.id || item.name) !== deletedId
                );
                state.menus[menuKey].count -= 1;
            }

            state.loading = false;
            toast.success('Data deleted successfully');
        },
        deleteCommonMenuDataByIDFail: (state, action) => {
            state.loading = false;
            state.error = action.payload;
            toast.error('Data Deletion failed', {
                autoClose: 2000
            });
        },

        // ------------------------------------------------------------


        getRedirectDataByID: (state) => {
            state.loading = true;
            state.error = null;
            // state.allocationByIDsSuccess=false
            // state.secondaryCreateFoScheduleSuccess=false
        },
        getRedirectDataByIDSuccess: (state, action) => {
            state.loading = false;
            state.dataById = [action.payload.data];
            // state.menuDataCount = [action.payload.data].length
        },
        getRedirectDataByIDFail: (state, action) => {
            state.loading = false;
            state.error = action.payload;
            toast.error('getting Data By Id is failed', {
                autoClose: 2000
            });
        },




        clearDrawerData: (state) => {
            state.dataById = null
        },

        clearCommonMenuData: (state, action) => {
            const menuKey = action.payload?.menuKey;
            if (menuKey) {
                if (state.menus[menuKey]) {
                    state.menus[menuKey] = {
                        data: [],
                        count: 0,
                        loading: false,
                        // searchAfter: null,
                        error: null
                    };
                }
            } else {
                state.menus = {};
            }
        },
    }
});

export const {

    getCommonMenuData,
    getCommonMenuDataSuccess,
    getCommonMenuDataFail,

    getCommonMenuCount,
    getCommonMenuCountSuccess,
    getCommonMenuCountFail,

    getCommonMenuDataByID,
    getCommonMenuDataByIDSuccess,
    getCommonMenuDataByIDFail,

    createCommonMenuData,
    createCommonMenuDataSuccess,
    createCommonMenuDataFail,

    updateCommonMenuDataByID,
    updateCommonMenuDataByIDSuccess,
    updateCommonMenuDataByIDFail,

    deleteCommonMenuDataByID,
    deleteCommonMenuDataByIDSuccess,
    deleteCommonMenuDataByIDFail,

    // ----------------------------------------------------



    // getRedirectedMenuData,
    // getRedirectedMenuDataSuccess,
    // getRedirectedMenuDataFail,

    getRedirectDataByID,
    getRedirectDataByIDSuccess,
    getRedirectDataByIDFail,


    clearCommonMenuData,
    clearDrawerData,

} = commonMenuSlice.actions;

export default commonMenuSlice.reducer;
