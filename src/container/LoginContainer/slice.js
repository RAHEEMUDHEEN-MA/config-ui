import { createSlice } from '@reduxjs/toolkit';
import { toast } from 'sonner';
const loginSlice = createSlice({
  name: 'login',
  initialState: {
    data: {},
    loading: false,
    error: null,
    loginLoader: false
  },
  reducers: {
    userLogin: (state) => {
      state.loading = true;
      state.error = null;
      state.loginLoader = true;
    },
    loginSuccess: (state, action) => {
      // state.loading = false;
      state.data = action.payload;
      state.loginLoader = false;
    },
    loginFail: (state, action) => {
      state.loading = false;
      state.error = action.payload;
      state.loginLoader = false;
    },
    tokenRefresh: (state) => {
      state.loading = true;
      state.error = null;
    },
    userLogout: (state) => {
      state.loading = true;
      state.error = null;
      state.user = null;
    },
    logoutSuccess: (state, action) => {
      state.loading = false;
      state.data = action.payload;
      state.user = null;
    },
    logoutFail: (state, action) => {
      state.loading = false;
      state.error = action.payload;
    },


  }
});

export const {
  tokenRefresh,
  userLogout,
  logoutSuccess,
  logoutFail,
  userLogin,
  loginSuccess,
  loginFail
} = loginSlice.actions;
export const selectError = (state) => state.login.error;

export default loginSlice.reducer;
