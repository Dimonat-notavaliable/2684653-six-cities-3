import { createReducer } from '@reduxjs/toolkit';
import { AuthorizationStatus, Cities } from '../const';
import { changeCity, loadOffers, requireAuthorization } from './action';
import { offers } from '../mocks/offers';
import { Offer, City } from '../types/offer';

type OffersState = {
  city: City;
  offers: Offer[];
  authorizationStatus: AuthorizationStatus;
};

const initialState: OffersState = {
  city: Cities[0],
  offers: offers,
  authorizationStatus: AuthorizationStatus.Unknown
};

const reducer = createReducer(initialState, (builder) => {
  builder
    .addCase(changeCity, (state, action) => {
      state.city = action.payload;
    })
    .addCase(loadOffers, (state) => {
      state.offers = offers;
    })
    .addCase(requireAuthorization, (state, action) => {
      state.authorizationStatus = action.payload;
    });
});

export {reducer};
