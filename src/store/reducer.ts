import { createReducer } from '@reduxjs/toolkit';
import { AuthorizationStatus, Cities } from '../const';
import { changeCity, loadOffers, requireAuthorization, setOffersLoadingStatus } from './action';
import { Offer, City } from '../types/offer';

type OffersState = {
  city: City;
  offers: Offer[];
  authorizationStatus: AuthorizationStatus;
  isOffersLoading: boolean;
};

const initialState: OffersState = {
  city: Cities[0],
  offers: [],
  authorizationStatus: AuthorizationStatus.Unknown,
  isOffersLoading: false
};

const reducer = createReducer(initialState, (builder) => {
  builder
    .addCase(changeCity, (state, action) => {
      state.city = action.payload;
    })
    .addCase(loadOffers, (state, action) => {
      state.offers = action.payload;
    })
    .addCase(requireAuthorization, (state, action) => {
      state.authorizationStatus = action.payload;
    })
    .addCase(setOffersLoadingStatus, (state, action) => {
      state.isOffersLoading = action.payload;
    });
});

export {reducer};
