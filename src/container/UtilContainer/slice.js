import { createSlice } from '@reduxjs/toolkit';

// this is for handling the extra util apis - eg:validation apis like email etc

const utilSlice = createSlice({
    name: 'util',
    initialState: {
        emailExists: null,
        phoneExists: null,
        checkingEmail: false,
        checkingPhone: false,
        sequenceNo: {},
        loading: false,
        error: null
    },
    reducers: {
        checkEmailExists: (state) => {
            state.checkingEmail = true;
            state.emailExists = null;
        },
        checkEmailExistsSuccess: (state, action) => {
            state.checkingEmail = false;
            state.emailExists = action.payload.exist;
        },
        checkEmailExistsFail: (state, action) => {
            state.checkingEmail = false;
            state.error = action.payload;
        },
        checkPhoneExists: (state) => {
            state.checkingPhone = true;
            state.phoneExists = null;
        },
        checkPhoneExistsSuccess: (state, action) => {
            state.checkingPhone = false;
            state.phoneExists = action.payload.exist;
        },
        checkPhoneExistsFail: (state, action) => {
            state.checkingPhone = false;
            state.error = action.payload;
        },
        clearValidationState: (state) => {
            state.emailExists = null;
            state.phoneExists = null;
            state.checkingEmail = false;
            state.checkingPhone = false;
        },
        clearEmailValidation: (state) => {
            state.emailExists = null;
            state.checkingEmail = false;
        },
        clearPhoneValidation: (state) => {
            state.phoneExists = null;
            state.checkingPhone = false;
        },

        getLastSeqNumber: (state) => {
            state.loading = true;
            state.error = null;
        },
        getLastSeqNumberSuccess: (state, action) => {
            state.loading = false;
            let seqNum = 0;
            const incrementBy = action?.metaPayLoad?.incrementBy || 100;
            if (action.payload.length === 1 && action.payload[0].sequenceNo > 999) {
                seqNum = action.payload[0].sequenceNo + incrementBy;
            } else if (action.payload.length === 0) {
                seqNum = 0;
            } else {
                state.error = action.payload;
            }
            const key = action.metaPayLoad?.key || 'LastSeqNumber';
            state.sequenceNo[key] = seqNum;
        },
        getLastSeqNumberFail: (state, action) => {
            state.loading = false;
            state.error = action.payload;
            toast.error(`Failed to fetch last Sequence Number  `, { autoClose: 3000 });
        }
    }
});

export const {
    checkEmailExists,
    checkEmailExistsSuccess,
    checkEmailExistsFail,
    checkPhoneExists,
    checkPhoneExistsSuccess,
    checkPhoneExistsFail,
    clearValidationState,
    clearEmailValidation,
    clearPhoneValidation,
    getLastSeqNumber,
    getLastSeqNumberSuccess,
    getLastSeqNumberFail
} = utilSlice.actions;

export default utilSlice.reducer;
