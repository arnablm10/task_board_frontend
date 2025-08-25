import { API } from "../config/APIConfig";
import {
    LOGGED_IN_USER,
    USER_LOGIN,
    USER_LOGOUT,
    REFRESH_ACCESS_TOKEN,
    USER_SIGNUP,
    ACCOUNT_DATA
} from "../constants/Endpoints";

export const getLoggedInUserAPI = async () => {
    const response = await API.get(LOGGED_IN_USER)
    return response;
}


export const loginUserAPI = async (payload) => {
    const response = await API.post(USER_LOGIN, {
        body: payload
    }, true);

    return response;
}

export const logoutUserAPI = async () => {
    const response = await API.post(USER_LOGOUT, {}, true);
    return response;
}

export const refreshAccessTokenAPI = () => {
    const response = API.post(REFRESH_ACCESS_TOKEN, {}, true);
    return response;
}


export const signUpAPI = async ( payload ) => {
    const response = await API.post(USER_SIGNUP, {
        body: payload
    });
    return response;
}

export const updatePartialAccountInfoAPI = async (payload, accountId) => {
    const response = await API.patch(ACCOUNT_DATA, {
        pathParams: { accountId },
        body: payload
    });
    return response;
}