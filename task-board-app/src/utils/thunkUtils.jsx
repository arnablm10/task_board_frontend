export const getThunkSuffix = thunk => thunk.typePrefix.split('/').pop();
export const getThunkNameFromAction = action => action.type.split('/')[1];
export const isThunkLoading = (thunk, loadingAPIs) => loadingAPIs.includes(getThunkSuffix(thunk));
export const isActionOfGivenSlice = (action, slice) => action.type.startsWith(slice);
export const DEFAULT_API_FAILURE_MESSAGE = "API Call Failed";
