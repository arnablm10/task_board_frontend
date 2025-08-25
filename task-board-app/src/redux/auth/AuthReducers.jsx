import { ACCESS_TOKEN, EXPIRES_AT } from "../../constants/PreferenceKeys";

export const initializeUser = (state, action) => { 
    const user = action.payload;
    state.id = user.id
    state.email = user.email;
    state.name = user.name;
    if (user.access_token) {
        localStorage.setItem(ACCESS_TOKEN, `Bearer ${user.access_token}`);
        localStorage.setItem(EXPIRES_AT, user.expires_at);
    }
}

export const clearUser = (state) => {
    state.id = null
    state.email = null;
    state.name = null;
}