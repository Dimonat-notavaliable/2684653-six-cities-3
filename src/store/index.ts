import { combineReducers, configureStore } from '@reduxjs/toolkit';
import { createApi } from '../services/api';
import { redirect } from '../middleware/redirect';
import { mainSlice } from './slices/main';
import { userSlice } from './slices/user';
import { offerSlice } from './slices/offer';
import { reviewSlice } from './slices/review';
import { favoriteSlice } from './slices/favorite';

export const appReducer = combineReducers({
  [mainSlice.name]: mainSlice.reducer,
  [userSlice.name]: userSlice.reducer,
  [offerSlice.name]: offerSlice.reducer,
  [reviewSlice.name]: reviewSlice.reducer,
  [favoriteSlice.name]: favoriteSlice.reducer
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
