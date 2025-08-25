export const BASE_URL = import.meta.env.VITE_BASE_URL;
export const USER_SIGNUP = BASE_URL + '/api/auth/signup/';
export const USER_LOGIN = BASE_URL + '/api/auth/login/'
export const LOGGED_IN_USER = BASE_URL + '/api/auth/cur-user';
export const REFRESH_ACCESS_TOKEN = BASE_URL + '/api/auth/token-refresh'
export const USER_LOGOUT = BASE_URL + '/api/auth/logout/';
export const ACCOUNT_DATA = BASE_URL + '/api/auth/accounts/:accountId/';

export const PROJECTS = BASE_URL + '/api/core/projects/';
export const PROJECT = BASE_URL + '/api/core/projects/:projectId';
export const JOIN_PROJECT = BASE_URL + '/api/core/projects/join/';
