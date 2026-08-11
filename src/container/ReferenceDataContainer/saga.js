import { call, takeEvery } from "redux-saga/effects";
import config from "config";
import commonApi from "container/api";
import { getReferenceDataSuccess, getReferenceDataFail } from "./slice";

function* getReferenceDataFn(action) {
    try {
        const { apiModule, endPoint, params, dataKey } = action.payload;
        let baseUrl = config[apiModule];
        if (apiModule && config[apiModule]) {
            baseUrl = config[apiModule];
        }

        let apiUrl = `${baseUrl}${endPoint}`;

        const filter = {
            limit: params?.size || 50,
            skip: params?.skip || 0,
            where: {
                and: []
            },
            order: []
        };

        if (params?.searchField && params?.searchTerm) {
            filter.where.and.push({
                [params.searchField]: {
                    like: params.searchTerm,
                    options: "i"
                }
            });
        }

        if (params?.filters && Array.isArray(params.filters) && params.filters.length > 0) {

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

        if (filter.where.and.length === 0) {
            delete filter.where;
        }
        if (filter.order.length === 0) {
            delete filter.order;
        }

        const filterString = JSON.stringify(filter);
        if (filterString) apiUrl += `?filter=${encodeURIComponent(filterString)}`;


        const apiParams = {
            api: apiUrl,
            method: "GET",
            successAction: getReferenceDataSuccess(),
            failAction: getReferenceDataFail(),
            authourization: "token",
            metaPayLoad: { ...action.payload, dataKey }
        };

        yield call(commonApi, apiParams);
    } catch (error) {
        console.error("Error in getReferenceDataFn:", error);
    }
}

export default function* referenceDataActionWatcher() {
    yield takeEvery('referenceData/getReferenceData', getReferenceDataFn);
}
