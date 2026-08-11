import { takeLatest, put } from 'redux-saga/effects';
import { getDemoData, getDemoDataSuccess, getDemoDataFail } from './slice';

function* fetchDemoData(action) {
  try {
    // Dummy delay to simulate network
    yield new Promise((resolve) => setTimeout(resolve, 1000));
    yield put(getDemoDataSuccess({ message: 'Welcome to the dashboard!' }));
  } catch (error) {
    yield put(getDemoDataFail(error.toString()));
  }
}

function* DemoActionWatcher() {
  yield takeLatest(getDemoData.type, fetchDemoData);
}

export default DemoActionWatcher;
