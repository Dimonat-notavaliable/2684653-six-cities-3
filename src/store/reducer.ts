import { createReducer } from '@reduxjs/toolkit';
import { Cities } from '../const';
import { changeCity, loadOffers } from './action';
import { offers } from '../mocks/offers';
import { Offer, City } from '../types/offer';

type OffersState = {
  city: City;
  offers: Offer[];
};

const initialState: OffersState = {
  city: Cities[0],
  offers: offers
};

const reducer = createReducer(initialState, (builder) => {
  builder
    .addCase(changeCity, (state, action) => {
      state.city = action.payload;
    })
    .addCase(loadOffers, (state) => {
      state.offers = offers;
    });
});

export {reducer};
