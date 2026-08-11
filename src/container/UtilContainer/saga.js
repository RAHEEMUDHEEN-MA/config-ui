import { takeEvery, call } from 'redux-saga/effects';
import commonApi from 'container/api';
import config from 'config';
import {
    checkEmailExistsSuccess,
    checkEmailExistsFail,
    checkPhoneExistsSuccess,
    checkPhoneExistsFail,
    getLastSeqNumberSuccess,
    getLastSeqNumberFail
} from './slice';

function* checkEmailExists(action) {
    try {
        let params = {
            api: `${config.backendIp}/users/check-email`,
            method: 'POST',
            successAction: checkEmailExistsSuccess(),
            failAction: checkEmailExistsFail(),
            authourization: 'token',
            body: JSON.stringify({ email: action.payload })
        };
        yield call(commonApi, params);
    } catch (error) {
        console.log(error);
    }
}

function* checkPhoneExists(action) {
    try {
        let params = {
            api: `${config.backendIp}/users/check-phone`,
            method: 'POST',
            successAction: checkPhoneExistsSuccess(),
            failAction: checkPhoneExistsFail(),
            authourization: 'token',
            body: JSON.stringify({ phone: action.payload })
        };
        yield call(commonApi, params);
    } catch (error) {
        console.log(error);
    }
}


function* getLastSeqNumber(action) {
    let updatedPayload = { ...action.payload };
    delete updatedPayload['endPoint'];
    delete updatedPayload['key'];
    delete updatedPayload['incrementBy'];
    try {
        const filter = updatedPayload;
        let params = {
            api: `${config.workflowIp}${action.payload?.endPoint}?filter=${JSON.stringify(filter)}`,
            method: 'GET',
            successAction: getLastSeqNumberSuccess(),
            failAction: getLastSeqNumberFail(),
            authourization: 'token',
            metaPayLoad: { key: action.payload?.key, incrementBy: action.payload?.incrementBy }
        };
        yield call(commonApi, params);
    } catch (error) {
        return error;
    }
}

export default function* UtilActionWatcher() {
    yield takeEvery('util/checkEmailExists', checkEmailExists);
    yield takeEvery('util/checkPhoneExists', checkPhoneExists);
    yield takeEvery('util/getLastSeqNumber', getLastSeqNumber);

}
