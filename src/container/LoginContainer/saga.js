import { takeEvery, call, put } from 'redux-saga/effects';

import { toast } from 'sonner';
import commonApi from '../api';
import config from '../../config';
console.log("🔍 ~  ~ src/container/LoginContainer/saga.js:6 ~ config:", config);
import {
  loginFail,
  loginSuccess
} from './slice';

function* login(action) {
  const data = {
    email: action.payload.email,
    password: action.payload.password
  };
  const datas = JSON.stringify(data);
  try {
    let params = {
      api: `${config.backendIp}/auth/login`,
      method: 'POST',
      successAction: loginSuccess(),
      failAction: loginFail(),
      body: datas,
      authourization: null
    };
    console.log("params", params);
    let res = yield call(commonApi, params);
    if (res) {
      if (res.accessToken || res.token) {
        localStorage.setItem(import.meta.env.REACT_APP_TOKEN || 'adminToken', res.accessToken || res.token);
        localStorage.setItem(import.meta.env.REACT_APP_REFRESHTOKEN || 'adminTokenRefresh', res.refreshToken || res.token || '');
      }

      let user = {
        user: {
          name: res.fullName || res?.user?.fullName || res?.user?.name || '',
          username: res.username || res?.user?.username || '',
          role: res.role || res?.user?.role || '',
          designation: res.designation || res?.user?.designation || ''
        }
      };

      localStorage.setItem(import.meta.env.REACT_APP_LOGINUSER || 'adminUser', JSON.stringify(user));
      toast.success('Login successfully', {
        autoClose: 3000
      });

      const redirectTo = localStorage.getItem('redirect_to');
      if (redirectTo) {
        localStorage.removeItem('redirect_to');
        if (redirectTo.startsWith('http')) {
          const token = localStorage.getItem(import.meta.env.REACT_APP_TOKEN || 'adminToken');
          if (token) {
            const separator = redirectTo.includes('?') ? '&' : '?';
            const finalRedirectTo = `${redirectTo.replace(/\/$/, '')}${separator}token=${token}`;
            window.location.href = finalRedirectTo;
          }
        } else {
          action.payload.navigate(redirectTo);
        }
      } else {
        yield action.payload.navigate('/dashboard');
      }
    }
  } catch (error) {
    if (error?.error?.statusCode === 401) {
      yield call(toast.error, 'Incorrect username/password', {
        autoClose: 3000
      });
    }
    else {
      yield call(toast.error, error?.error?.message || 'Login failed. Please try again.', {
        autoClose: 3000
      });
    }
  }
}


function* logout(action) {
  let params = {
    api: `${config.backendIp}/logout`,
    method: 'POST',
    successAction: logoutSuccess(),
    failAction: logoutFail(),
    authourization: 'token',
    body: {}
  };
  try {
    let res = yield call(commonApi, params);
    if (res) {
      action.payload.navigate('/login');
    }
  } catch (err) {
    // Proceed to log out locally even if backend throws an error
    action.payload.navigate('/login');
  } finally {
    localStorage.removeItem(import.meta.env.REACT_APP_TOKEN || 'adminToken');
    localStorage.removeItem(import.meta.env.REACT_APP_REFRESHTOKEN || 'adminTokenRefresh');
    localStorage.removeItem(import.meta.env.REACT_APP_LOGINUSER || 'adminUser');
    // localStorage.setItem(process.env.REACT_APP_LOGOUTEVENT, Date.now());
  }
}

function* updateToken() {
  try {
    const refreshToken = localStorage.getItem(import.meta.env.REACT_APP_REFRESHTOKEN || 'adminTokenRefresh');
    const data = {
      refreshToken: refreshToken
    };
    const datas = JSON.stringify(data);
    let params = {
      api: `${config.backendIp}/auth/token-refresh`,
      method: 'POST',
      successAction: loginSuccess(),
      failAction: loginFail(),
      authourization: null,
      body: datas
    };
    let res = yield call(commonApi, params);
    if (res) {
      if (res.accessToken || res.token) {
        localStorage.setItem(import.meta.env.REACT_APP_TOKEN || 'adminToken', res.accessToken || res.token);
        localStorage.setItem(import.meta.env.REACT_APP_REFRESHTOKEN || 'adminTokenRefresh', res.refreshToken || res.token || '');
      }
    }
  } catch (error) {
    console.log(error);
  }
}


export default function* LoginActionWatcher() {
  yield takeEvery('login/userLogin', login);
  yield takeEvery('login/userLogout', logout);
  yield takeEvery('login/tokenRefresh', updateToken);

}
