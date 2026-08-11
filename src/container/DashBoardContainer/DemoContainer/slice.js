import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  demoData: null,
  loading: false,
  error: null,
};

const demoSlice = createSlice({
  name: 'demoDashboard',
  initialState,
  reducers: {
    getDemoData: (state) => {
      state.loading = true;
    },
    getDemoDataSuccess: (state, action) => {
      state.loading = false;
      state.demoData = action.payload;
    },
    getDemoDataFail: (state, action) => {
      state.loading = false;
      state.error = action.payload;
    },
  },
});

export const { getDemoData, getDemoDataSuccess, getDemoDataFail } = demoSlice.actions;

export default demoSlice.reducer;
