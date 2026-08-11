import { put } from 'redux-saga/effects';
import { Base64 } from 'js-base64';
import apiConfig from '../config';


let isRefreshing = false;
let failedQueue = [];

const processQueue = (error, token = null) => {
  failedQueue.forEach(prom => {
    if (error) {
      prom.reject(error);
    } else {
      prom.resolve(token);
    }
  });
  failedQueue = [];
};

const { fetch: originalFetch } = window;
window.fetch = async (...args) => {
  let [resource, config] = args;
  config = {
    ...(config || {}),
    credentials: 'include',
    headers: {
      ...(config?.headers || {}),
      'x-client-id': import.meta.env.REACT_APP_CLIENT_ID || 'web-admin'
    }
  };
  let response = await originalFetch(resource, config);

  // If unauthorized and NOT an auth flow endpoint (login, send-otp, token-refresh)
  const isAuthFlowEndpoint = ['/auth/token-refresh', '/auth/admin/login', '/auth/login', '/auth/send-otp', '/auth/login-otp'].some(ep => resource.endsWith(ep) || resource.includes(ep));
  if (!response.ok && response.status === 401 && !isAuthFlowEndpoint) {

    if (isRefreshing) {
      // Pause this request in the queue while the refresh is happening
      return new Promise(function (resolve, reject) {
        failedQueue.push({ resolve, reject });
      }).then(token => {
        // Retry the request!
        let retryConfig = { ...config };
        if (retryConfig.headers && retryConfig.headers.Authorization) {
          retryConfig.headers.Authorization = `Bearer ${token}`;
        }
        return originalFetch(resource, retryConfig);
      }).catch(err => {
        return Promise.reject(err);
      });
    }

    const refreshToken = localStorage.getItem(import.meta.env.REACT_APP_REFRESHTOKEN || 'adminTokenRefresh');

    isRefreshing = true;

    return new Promise(function (resolve, reject) {
      originalFetch(`${apiConfig.backendIp}/auth/token-refresh`, {
        method: 'POST',
        headers: {
          Accept: 'application/json',
          'Content-Type': 'application/json'
        },
        credentials: 'include',
        body: JSON.stringify({ refreshToken: refreshToken })
      })
        .then(async (result) => {
          if (!result.ok) {
            throw result;
          }
          let refreshResponse = await result.json();

          if (refreshResponse.accessToken) {
            localStorage.setItem(import.meta.env.REACT_APP_TOKEN || 'adminToken', refreshResponse.accessToken || refreshResponse.token);
            localStorage.setItem(import.meta.env.REACT_APP_REFRESHTOKEN || 'adminTokenRefresh', refreshResponse.refreshToken || '');

            let retryConfig = { ...config };
            if (retryConfig.headers && retryConfig.headers.Authorization) {
              retryConfig.headers.Authorization = `Bearer ${refreshResponse.accessToken}`;
            }

            processQueue(null, refreshResponse.accessToken);
            resolve(originalFetch(resource, retryConfig));
          } else {
            throw new Error("No token returned");
          }
        })
        .catch((err) => {
          processQueue(err, null);
          localStorage.clear();
          window.location.href = '/login';
          reject(err);
        })
        .finally(() => {
          isRefreshing = false;
        });
    });
  }

  return response;
};

function* commonApi(value) {

  const token = localStorage.getItem(import.meta.env.REACT_APP_TOKEN || 'adminToken');
  const isTokenEmpty = !token || token === 'null' || token === 'undefined';

  let authorization = value.authourization
    ? value.authourization === 'Basic'
      ? 'Basic ' + Base64.btoa(value.body.email + ':' + value.body.password)
      : !isTokenEmpty ? `Bearer ${token}` : null
    : !isTokenEmpty ? `Bearer ${token}` : null;

  const authHeader = {
    Accept: 'application/json',
    'Content-Type': 'application/json',
    ...(authorization ? { Authorization: authorization } : {})
    // Origin: 'http://localhost:3000'
  };
  const noauthHeader = {
    Accept: 'application/json',
    'Content-Type': 'application/json'
  };

  try {
    const response = yield fetch(`${value.api}`, {
      method: `${value.method}`,
      headers: value.authourization !== null ? authHeader : noauthHeader,
      body: value.body ? value.body : null
    });

    if (!response.ok) {
      throw response;
    } else {
      if (response.status === 204) {
        yield put({
          type: `${value.successAction.type}`,
          payload: value.payload,
          metaPayLoad: value.metaPayLoad
        });

        return { status: 204, msg: 'Updated Successfully' };
      } else {
        const resJSON = yield response.json();
        yield put({
          type: `${value.successAction.type}`,
          payload: resJSON,
          metaPayLoad: value.metaPayLoad
        });
        return resJSON;
      }
    }
  } catch (error) {
    let throwError = error;
    try {
      if (typeof error.json === 'function') {
        throwError = yield error.json();
      }
    } catch (e) {
      console.error("Error parsing error response:", e);
    }

    yield put({
      type: `${value.failAction.type}`,
      payload: throwError
    });
    throw throwError;
  }
}

export default commonApi;
