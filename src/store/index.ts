import { combineReducers, configureStore } from '@reduxjs/toolkit';
import { createApi } from '../services/api';
import { redirect } from '../middleware/redirect';
import { mainSlice } from './slices/main';
import { userSlice } from './slices/user';

export const appReducer = combineReducers({
  [mainSlice.name]: mainSlice.reducer,
  [userSlice.name]: userSlice.reducer
});

export const api = createApi();

export const store = configureStore({
  reducer: appReducer,
  middleware: (getDefaultMiddleware) => getDefaultMiddleware({
    thunk: {
      extraArgument: api,
    },
  }).concat(redirect)
});
