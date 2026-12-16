import { createSlice } from '@reduxjs/toolkit';
import { Offer } from '../../types/offer';
import { RequestStatus } from '../../const';
import { fetchFavoritesAction } from '../api-action';

type FavoriteState = {
  favorites: Offer[];
  status: RequestStatus;
};

const initialState: FavoriteState = {
  favorites: [],
  status: RequestStatus.Idle
};

const favoriteSlice = createSlice({
  extraReducers: (builder) => {
    builder
      .addCase(fetchFavoritesAction.pending, (state) => {
        state.status = RequestStatus.Loading;
      })
      .addCase(fetchFavoritesAction.fulfilled, (state, action) => {
        state.favorites = action.payload;
        state.status = RequestStatus.Success;
      })
      .addCase(fetchFavoritesAction.rejected, (state) => {
        state.status = RequestStatus.Failed;
      });
  },
  initialState,
  name: 'favorite',
  reducers: {}
});

const favoriteActions = {...favoriteSlice.actions, fetchFavoritesAction};

export {favoriteActions, favoriteSlice};
