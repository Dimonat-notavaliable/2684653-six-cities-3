import { createReducer } from '@reduxjs/toolkit';
import { cities } from '../mocks/cities';
import { changeCity, loadOffers } from './action';
import { offers } from '../mocks/offers';
import { Offer, City } from '../types/offer';

const initialState: {
  city: City;
  offers: Offer[];
} = {
  city: cities[0],
  offers: []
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
