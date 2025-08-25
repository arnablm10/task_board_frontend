import { createSlice } from "@reduxjs/toolkit";
import { 
    commonExtraReducers,
    loginExtraReducers,
    getLoggedInUserExtraReducers,
    updatePartialAccountInfoExtraReducers,
    refreshAccessTokenExtraReducers
} from "./AuthExtraReducers";
import { 
    initializeUser,
    clearUser
} from "./AuthReducers";


const initialState = {
    id: null,
    email: null,
    name: null,
    isRefreshingUser: false,
    loading: [],
}

const AuthSlice = createSlice({
    name: "auth",
    initialState: initialState,
    reducers: {
        initializeUser,
        clearUser
    },
    extraReducers: (builder) => {
        // always mention the .addMatchers at the last, otherwise for multimatches 
        // with a matcher and a case it will only match with matcher (or error)
        loginExtraReducers(builder);
        refreshAccessTokenExtraReducers(builder);
        getLoggedInUserExtraReducers(builder);
        updatePartialAccountInfoExtraReducers(builder);
        commonExtraReducers(builder);
        
    }
})

export default AuthSlice.reducer;
