import { createSlice } from '@reduxjs/toolkit';
import { Offer } from '../../types/offer';
import { RequestStatus } from '../../const';
import { fetchFavoritesAction, logoutAction, postFavoriteAction } from '../api-action';

type FavoriteState = {
  favorites: Offer[];
  pendingFavorites: Offer['id'][];
  status: RequestStatus;
};

const initialState: FavoriteState = {
  favorites: [],
  pendingFavorites: [],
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
      })
      .addCase(postFavoriteAction.pending, (state, action) => {
        state.status = RequestStatus.Loading;
        state.pendingFavorites.push(action.meta.arg.offerId);
      })
      .addCase(postFavoriteAction.fulfilled, (state, action) => {
        state.status = RequestStatus.Success;
        if (action.payload.isFavorite) {
          state.favorites.push(action.payload);
        } else {
          state.favorites = state.favorites.filter((offer) => offer.id !== action.payload.id);
        }

        state.pendingFavorites = state.pendingFavorites.filter((pendingId) => pendingId !== action.payload.id);
      })
      .addCase(postFavoriteAction.rejected, (state, action) => {
        state.status = RequestStatus.Failed;
        state.pendingFavorites = state.pendingFavorites.filter((pending) => pending !== action.meta.arg.offerId);
      })
      .addCase(logoutAction.fulfilled, (state) => {
        state.favorites = [];
      });
  },
  initialState,
  name: 'favorite',
  reducers: {}
});

const favoriteActions = {...favoriteSlice.actions, fetchFavoritesAction, postFavoriteAction};

export {favoriteActions, favoriteSlice};
