import { createAsyncThunk } from "@reduxjs/toolkit";
import { 
    getLoggedInUserAPI,
    refreshAccessTokenAPI,
    loginUserAPI,
    logoutUserAPI,
    signUpAPI,
    updatePartialAccountInfoAPI
 } from "../../repositories/AuthRepository";
import { DEFAULT_API_FAILURE_MESSAGE } from "../../utils/thunkUtils";


export const getLoggedInUser = createAsyncThunk(
    'auth/getLoggedInUser',
    async (payload, thunkAPI) => {
        try {
            return await getLoggedInUserAPI();
        } catch (err) {
            /**
             * Access token had expired or any other issue. API call to generate
             * new access_token from the refresh token that's stored in http cookie
            */
           thunkAPI.rejectWithValue(err?.cause || DEFAULT_API_FAILURE_MESSAGE);
           try {
            return await thunkAPI.dispatch(refreshAccessToken()).unwrap();
           } catch (err) {
            return thunkAPI.rejectWithValue(err?.cause || DEFAULT_API_FAILURE_MESSAGE);
           }
        }
    }
)

export const refreshAccessToken = createAsyncThunk(
    'auth/refreshAccessToken',
    async (payload, thunkAPI) => {
        try {
            return await refreshAccessTokenAPI();
        } catch (err) {
            thunkAPI.dispatch({ type: 'RESET_STORE' });
            return thunkAPI.rejectWithValue(err?.cause || DEFAULT_API_FAILURE_MESSAGE);
        }
    }
)


export const loginUser = createAsyncThunk(
    'auth/login',
    async (payload, thunkAPI) => {
        try {
            return await loginUserAPI(payload);
        } catch (err) {
            // this line is needed to generate the proper /rejected extraReducer,
            // otherwise /fulfilled is called as if it was successful
            return thunkAPI.rejectWithValue(err?.cause || DEFAULT_API_FAILURE_MESSAGE);
        }
    }
)


export const logoutUser = createAsyncThunk(
    'auth/logout',
    async (payload, thunkAPI) => {
        try {
            return await logoutUserAPI();
        } catch (err) {
            // this line is needed to generate the proper /rejected extraReducer,
            // otherwise /fulfilled is called as if it was successful
            return thunkAPI.rejectWithValue(err?.cause || DEFAULT_API_FAILURE_MESSAGE);
        }
    }
)


export const signupUser = createAsyncThunk(
    'auth/signup',
    async (payload, thunkAPI) => {
        try {
            return await signUpAPI(payload);
        } catch (err) {
            // this line is needed to generate the proper /rejected extraReducer,
            // otherwise /fulfilled is called as if it was successful
            return thunkAPI.rejectWithValue(err?.cause || DEFAULT_API_FAILURE_MESSAGE);
        }
    }
)

export const updatePartialAccountInfo = createAsyncThunk(
    'auth/updatePartialAccountInfo',
    async ({payload, accountId}, thunkAPI) => {
        try {
            return await updatePartialAccountInfoAPI(payload, accountId);
        } catch (err) {
            // this line is needed to generate the proper /rejected extraReducer,
            // otherwise /fulfilled is called as if it was successful
            return thunkAPI.rejectWithValue(err?.cause || DEFAULT_API_FAILURE_MESSAGE);
        }
    }
)