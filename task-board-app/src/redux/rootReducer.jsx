// src/app/rootReducer.js
import { combineReducers } from '@reduxjs/toolkit'
import authReducer from './auth/AuthSlice'
import appCoreReducer from './app_core/AppCoreSlice';
// import conversationReducer from './ai_core/conversations/conversationSlice';
// import messageReducer from './ai_core/messages/messageSlice';
// import { ACCESS_TOKEN, NOT_AUTHENTICATED } from '../constants/PreferenceKeys';

const appReducer = combineReducers({
  auth: authReducer,
  appCore: appCoreReducer,
  // conversations: conversationReducer,
  // messages: messageReducer,
})

const rootReducer = (state, action) => {
  if (action.type === 'RESET_STORE') {
    // localStorage.setItem(ACCESS_TOKEN, NOT_AUTHENTICATED);
    state = undefined // This resets the entire Redux state
  }
  return appReducer(state, action)
}

export default rootReducer;
