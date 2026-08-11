import React from 'react';
import { Navigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';

import { loginSuccess } from 'container/LoginContainer/slice';

const AuthGuard = (children) => {
  const dispatch = useDispatch();
  const isAuthenticated = JSON.parse(localStorage.getItem(process.env.REACT_APP_LOGINUSER));

  dispatch(loginSuccess(isAuthenticated));
  // if (!isAuthenticated||isAuthenticated.user.role !=='super_admin') {
  if (!isAuthenticated) {
    return <Navigate to="/login" />;
  }

  return children.children;
};

export default AuthGuard;
