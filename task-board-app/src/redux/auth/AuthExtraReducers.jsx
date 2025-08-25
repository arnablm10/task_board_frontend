import {
    getThunkNameFromAction,
    isActionOfGivenSlice
} from '../../utils/thunkUtils';
import { 
    getLoggedInUser,
    loginUser,
    refreshAccessToken,
    updatePartialAccountInfo 
} from './AuthThunks';
import { 
    initializeUser,
 } from './AuthReducers';

 import { isFulfilled, isPending, isRejectedWithValue } from '@reduxjs/toolkit';

export const commonExtraReducers = (builder) => {
    builder
    .addMatcher(isPending, (state, action) => {
        const thunkName = getThunkNameFromAction(action);
        state.loading.push(thunkName);
    })
    .addMatcher(isFulfilled, (state, action) => {
        const thunkName = getThunkNameFromAction(action);
        const index = state.loading.indexOf(thunkName);
        if (index != -1) {
            state.loading.splice(index, 1);
        }   
    })
    .addMatcher(isRejectedWithValue, (state, action) => {
        const thunkName = getThunkNameFromAction(action);
        const index = state.loading.indexOf(thunkName);
        if (index != -1) {
            state.loading.splice(index, 1);
        }        
    })
}

export const getLoggedInUserExtraReducers = builder => {
    builder
    .addCase(getLoggedInUser.fulfilled, (state, action) => {
        initializeUser(state, action);
    })
}

export const refreshAccessTokenExtraReducers = builder => {
    builder
    .addCase(refreshAccessToken.fulfilled, initializeUser)
}

export const loginExtraReducers = (builder) => {
    builder
    .addCase(loginUser.fulfilled, initializeUser)
}

export const updatePartialAccountInfoExtraReducers = (builder) => {
    builder.
    addCase(updatePartialAccountInfo.fulfilled, initializeUser)
}

