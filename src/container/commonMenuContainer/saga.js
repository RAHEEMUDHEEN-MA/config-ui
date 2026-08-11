
import { call, put, takeEvery, takeLatest, takeLeading } from "redux-saga/effects";
import config from "config";
import commonApi from "container/api";
import {
    getCommonMenuDataFail,
    getCommonMenuDataSuccess,
    getCommonMenuCountSuccess,
    getCommonMenuCountFail,
    getCommonMenuDataByIDSuccess,
    getCommonMenuDataByIDFail,
    createCommonMenuDataSuccess,
    createCommonMenuDataFail,
    updateCommonMenuDataByIDSuccess,
    updateCommonMenuDataByIDFail,
    deleteCommonMenuDataByIDSuccess,
    deleteCommonMenuDataByIDFail,
    getCommonMenuDataByID
} from "./slice";
import { getBaseUrl } from "utils/getBaseUrl";

// ------GET-------get common menu data for tables---------
function* getCommonMenuDataFn(action) {
    try {
        const { apiModule, endPoint, params, menuKey, tableStructure, drawerConfigs } = action.payload;

        const filter = {
            limit: params?.size || 20,
            skip: params?.skip || 0,
            where: {
                and: []
            },
            order: []
        };

        if (drawerConfigs?.fetchById && tableStructure?.columns) {
            const fields = { id: true };
            tableStructure.columns.forEach(col => {
                if (col.fieldName) {
                    fields[col.fieldName] = true;
                }
            });
            filter.fields = fields;
        }

        if (params?.searchField && params?.searchTerm) {
            filter.where.and.push({
                [params.searchField]: {
                    like: params.searchTerm,
                    options: "i"
                }
            });
        }

        if (params?.filters && params.filters.filter(filter => filter.field && filter.value).length > 0) {
            params.filters.forEach(filterItem => {
                if (filterItem.field && filterItem.value) {
                    filter.where.and.push({
                        [filterItem.field]: filterItem.value
                    });
                }
            });
        }

        if (params?.baseFilter) {
            Object.entries(params.baseFilter).forEach(([key, value]) => {
                filter.where.and.push({
                    [key]: value
                });
            });
        }

        if (params?.sortField && params?.sortOrder) {
            filter.order.push(`${params.sortField} ${params.sortOrder.toUpperCase()}`);
        }


        if (filter.where.and.length === 0) {
            delete filter.where;
        }

        if (filter.order.length === 0) {
            delete filter.order;
        }

        const filterString = JSON.stringify(filter);

        const baseUrl = getBaseUrl(apiModule);

        const apiUrl = `${baseUrl}${endPoint}?filter=${encodeURIComponent(filterString)}`;

        const apiParams = {
            api: apiUrl,
            method: "GET",
            successAction: getCommonMenuDataSuccess(),
            failAction: getCommonMenuDataFail(),
            authourization: "token",
            metaPayLoad: { ...action.payload, menuKey }
        };

        yield call(commonApi, apiParams);

    } catch (error) {
        console.error("Error in getCommonMenuDataFn:", error);
    }
}

// ------GET------Get menu data count table pagination-----------------
function* getCommonMenuCountFn(action) {
    try {
        const { apiModule, endPoint, params, menuKey } = action.payload;

        const where = { and: [] };

        if (params?.searchField && params?.searchTerm) {
            where.and.push({
                [params.searchField]: {
                    like: params.searchTerm,
                    options: "i"
                }
            });
        }

        if (params?.filters && params.filters.filter(filter => filter.field && filter.value).length > 0) {
            params.filters.forEach(filterItem => {
                if (filterItem.field && filterItem.value) {
                    where.and.push({
                        [filterItem.field]: filterItem.value
                    });
                }
            });
        }

        if (params?.baseFilter) {
            Object.entries(params.baseFilter).forEach(([key, value]) => {
                where.and.push({
                    [key]: value
                });
            });
        }


        const whereString = where.and.length > 0 ? JSON.stringify(where) : "{}";
        const baseUrl = getBaseUrl(apiModule);
        const apiUrl = `${baseUrl}${endPoint}/count?where=${encodeURIComponent(whereString)}`;

        const apiParams = {
            api: apiUrl,
            method: "GET",
            successAction: getCommonMenuCountSuccess(),
            failAction: getCommonMenuCountFail(),
            authourization: "token",
            metaPayLoad: { menuKey }
        };

        yield call(commonApi, apiParams);

    } catch (error) {
        console.error("Error in getCommonMenuCountFn:", error);
    }
}

// ------GET------Get menu data by ID for drawer-----------------
function* getCommonMenuDataByIDFn(action) {
    try {
        const { apiModule, index, id } = action.payload
        let apiUrl
        const baseUrl = getBaseUrl(apiModule);

        if (index && index.startsWith('/')) {
            apiUrl = `${baseUrl}${index}/${id}`;
        } else {
            apiUrl = `${baseUrl}/get-by-id?index=${index}&id=${id}`;
        }
        const apiParams = {
            api: apiUrl,
            method: "GET",
            successAction: getCommonMenuDataByIDSuccess(),
            failAction: getCommonMenuDataByIDFail(),
            authourization: "token",
        };
        yield call(commonApi, apiParams);
    } catch (error) {
        console.error("Error in get By ID Saga:", error);
    }
}

// ------POST------Create menu data for genaric create form-----------------
function* createCommonMenuDataFn(action) {
    const { menuConfig, data, onSuccess } = action?.payload;
    const { apiEndPoint, apiModule } = menuConfig;
    const menuKey = menuConfig?.menuKey || menuConfig?.routerConfigs?.path;

    try {
        const baseUrl = getBaseUrl(apiModule);
        const apiUrl = `${baseUrl}${apiEndPoint}`;
        const apiParams = {
            api: apiUrl,
            method: 'POST',
            successAction: createCommonMenuDataSuccess(),
            failAction: createCommonMenuDataFail(),
            authourization: 'token',
            body: JSON.stringify(data),
            metaPayLoad: { menuKey }
        };
        const res = yield call(commonApi, apiParams);

        if (res) {
            if (onSuccess && typeof onSuccess === 'function') {
                yield call(onSuccess, res.data);
            }
        }
    } catch (error) {
        console.error('Data Creation Error:', error);
        // yield put(createCommonMenuDataFail(error));
    }
}

// ------PATCH------Update menu data by ID for genaric edit form-----------------
function* updateCommonMenuDataByIDFn(action) {
    const { menuConfig, data, id, onSuccess } = action?.payload;
    const { apiEndPoint, apiModule } = menuConfig;
    const menuKey = menuConfig?.menuKey || menuConfig?.routerConfigs?.path;
    try {
        const baseUrl = getBaseUrl(apiModule);
        let apiUrl = `${baseUrl}${apiEndPoint}/${id}`
        const apiParams = {
            api: apiUrl,
            method: 'PATCH',
            successAction: updateCommonMenuDataByIDSuccess(),
            failAction: updateCommonMenuDataByIDFail(),
            authourization: 'token',
            body: JSON.stringify(data),
            metaPayLoad: { menuKey, data, id }
        };
        const res = yield call(commonApi, apiParams);

        if (res) {
            onSuccess(res.data)
            yield put(getCommonMenuDataByID({
                apiModule: menuConfig.apiModule,
                index: menuConfig.apiEndPoint,
                id: id,
                apiType: menuConfig.apiType
            }));
        }
    } catch (error) {
        console.error('Data Update Error:', error);
    }
}

// ------DELETE------Delete menu data by ID for common details tab-----------------
function* deleteCommonMenuDataByIDFn(action) {
    const { menuConfig, id, onSuccess } = action?.payload;
    const { apiEndPoint, apiModule } = menuConfig;
    const menuKey = menuConfig?.menuKey || menuConfig?.routerConfigs?.path;
    try {
        const baseUrl = getBaseUrl(apiModule);
        let apiUrl = `${baseUrl}${apiEndPoint}/${id}`
        const apiParams = {
            api: apiUrl,
            method: 'DELETE',
            successAction: deleteCommonMenuDataByIDSuccess(),
            failAction: deleteCommonMenuDataByIDFail(),
            authourization: 'token',
            metaPayLoad: { menuKey }
        };
        const res = yield call(commonApi, apiParams);

        if (res) {
            onSuccess(res.data)
        }
    } catch (error) {
        console.error('Data Delete Error:', error);
    }
}

// -----------------not using--------------------

function* getRedirectDataByIDFn(action) {
    try {
        const { index, id } = action.payload
        const apiUrl = `${config.ip}/get-by-id?index=${index}&id=${id}`;

        const apiParams = {
            api: apiUrl,
            method: "GET",
            successAction: getRedirectDataByIDSuccess(),
            failAction: getRedirectDataByIDFail(),
            authourization: "token",
        };
        yield call(commonApi, apiParams);
    } catch (error) {
        console.error("Error in get By ID Saga:", error);
    }
}



export default function* commonMenuActionWacther() {
    yield takeEvery('commonMenu/getCommonMenuData', getCommonMenuDataFn);
    yield takeEvery('commonMenu/getCommonMenuCount', getCommonMenuCountFn);
    yield takeEvery('commonMenu/getCommonMenuDataByID', getCommonMenuDataByIDFn);
    yield takeLeading('commonMenu/createCommonMenuData', createCommonMenuDataFn);
    yield takeLeading('commonMenu/updateCommonMenuDataByID', updateCommonMenuDataByIDFn);
    yield takeLeading('commonMenu/deleteCommonMenuDataByID', deleteCommonMenuDataByIDFn);

    // -----------------not usingg-----------
    yield takeEvery('commonMenu/getRedirectDataByID', getRedirectDataByIDFn);

}