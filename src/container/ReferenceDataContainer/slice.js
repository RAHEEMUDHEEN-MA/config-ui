import { createSlice } from '@reduxjs/toolkit';
import { toast } from 'sonner';

// this is for handling the common table's and drawer's filter and form dropdown datas
const referenceDataSlice = createSlice({
    name: 'referenceData',
    initialState: {
        loading: false,
        error: null,
        data: {},
    },

    reducers: {
        getReferenceData: (state) => {
            state.error = null;
        },
        getReferenceDataSuccess: (state, action) => {
            state.loading = false;
            const { dataKey } = action.metaPayLoad;
            if (action.payload.data) {
                state.data[dataKey] = action.payload.data;
            } else {
                state.data[dataKey] = action.payload;
            }

        },
        getReferenceDataFail: (state, action) => {
            state.loading = false;
            state.error = action.payload;
            toast.error('Fetching data failed');
        },

        clearReferenceData: (state, action) => {
            const key = action.payload?.key;
            if (key) {
                delete state.data[key];
            }
        },

    }
});

export const {
    getReferenceData,
    getReferenceDataSuccess,
    getReferenceDataFail,
    clearReferenceData,
} = referenceDataSlice.actions;

export default referenceDataSlice.reducer;
