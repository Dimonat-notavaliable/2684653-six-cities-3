import { createSlice } from '@reduxjs/toolkit';
import { DetailedOffer, Offer } from '../../types/offer';
import { RequestStatus } from '../../const';
import { fetchFavoritesAction, fetchNearbyAction, fetchOfferAction, logoutAction, postFavoriteAction } from '../api-action';

type OfferState = {
  offer: DetailedOffer | null;
  nearby: Offer[];
  status: RequestStatus;
};

const initialState: OfferState = {
  offer: null,
  nearby: [],
  status: RequestStatus.Idle
};

const offerSlice = createSlice({
  extraReducers: (builder) => {
    builder
      .addCase(fetchOfferAction.pending, (state) => {
        state.status = RequestStatus.Loading;
      })
      .addCase(fetchOfferAction.fulfilled, (state, action) => {
        state.offer = action.payload;
        state.status = RequestStatus.Success;
      })
      .addCase(fetchOfferAction.rejected, (state) => {
        state.status = RequestStatus.Failed;
      })
      .addCase(fetchNearbyAction.fulfilled, (state, action) => {
        state.nearby = action.payload;
      })
      .addCase(postFavoriteAction.fulfilled, (state, action) => {
        if (
          state.offer
          && state.offer.id === action.payload.id
          && state.offer.isFavorite !== action.payload.isFavorite
        ) {
          state.offer.isFavorite = action.payload.isFavorite;
        }
      })
      .addCase(fetchFavoritesAction.fulfilled, (state, action) => {
        const favoriteIds = action.payload.map((favorite) => favorite.id);
        if (state.offer) {
          state.offer.isFavorite = favoriteIds.includes(state.offer.id);
        }
        state.nearby.forEach((offer) => {
          offer.isFavorite = favoriteIds.includes(offer.id);
        });
      })
      .addCase(logoutAction.fulfilled, (state) => {
        if (state.offer) {
          state.offer.isFavorite = false;
        }
        state.nearby.forEach((offer) => {
          offer.isFavorite = false;
        });
      });
  },
  initialState,
  name: 'offer',
  reducers: {}
});

const offerActions = {...offerSlice.actions, fetchOfferAction, fetchNearbyAction};

export {offerActions, offerSlice};
