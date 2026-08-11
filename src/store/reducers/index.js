// third-party
import { combineReducers } from 'redux';

// project import
import menu from './menu';
import loginReducer from 'container/LoginContainer/slice';
import demoReducer from 'container/DashBoardContainer/DemoContainer/slice';
import commonMenu from 'container/commonMenuContainer/slice';
import referenceDataReducer from 'container/ReferenceDataContainer/slice';
import utilReducer from 'container/UtilContainer/slice';

// ==============================|| COMBINE REDUCERS ||============================= //

const reducers = combineReducers({
  menu: menu,
  login: loginReducer,
  demoDashboard: demoReducer,
  commonMenu: commonMenu,
  referenceData: referenceDataReducer,
  util: utilReducer
});

export default reducers;
