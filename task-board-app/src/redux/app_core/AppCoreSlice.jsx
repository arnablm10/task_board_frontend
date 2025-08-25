import { createSlice } from "@reduxjs/toolkit";
// import { 
//     commonExtraReducers,
//     loginExtraReducers,
//     getLoggedInUserExtraReducers,
//     updatePartialAccountInfoExtraReducers,
//     refreshAccessTokenExtraReducers
// } from "./AuthExtraReducers";
// import { 
//     initializeUser,
//     clearUser
// } from "./AuthReducers";
import { createProjectExtraReducer, getAllProjectsExtraReducer, joinProjectExtraReducers } from "./AppCoreExtraReducers";


const initialState = {
    projects: null,
    tasks: null
}

const AuthSlice = createSlice({
    name: "appCore",
    initialState: initialState,
    reducers: {
    },
    extraReducers: (builder) => {
        getAllProjectsExtraReducer(builder);
        joinProjectExtraReducers(builder);
        createProjectExtraReducer(builder);
        // always mention the .addMatchers at the last, otherwise for multimatches 
        // with a matcher and a case it will only match with matcher (or error)
        
    }
})

export default AuthSlice.reducer;
