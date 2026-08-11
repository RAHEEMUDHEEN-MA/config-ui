import { all, call } from 'redux-saga/effects';

import LoginActionWatcher from '../container/LoginContainer/saga';
import DemoActionWatcher from 'container/DashBoardContainer/DemoContainer/saga';
import commonMenuActionWatcher from 'container/commonMenuContainer/saga';
import ReferenceDataActionWatcher from 'container/ReferenceDataContainer/saga';
import UtilActionWatcher from 'container/UtilContainer/saga';

function* rootSaga() {
  yield all([
    call(LoginActionWatcher),
    call(DemoActionWatcher),
    call(commonMenuActionWatcher),
    call(ReferenceDataActionWatcher),
    call(UtilActionWatcher),
  ]);
}

export default rootSaga;
