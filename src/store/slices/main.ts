import { PayloadAction, createSlice } from '@reduxjs/toolkit';
import { Cities } from '../../const';
import { Offer, City } from '../../types/offer';

type MainState = {
  city: City;
  offers: Offer[];
  isOffersLoading: boolean;
};

const initialState: MainState = {
  city: Cities[0],
  offers: [],
  isOffersLoading: false
};

const mainSlice = createSlice({
  initialState,
  name: 'main',
  reducers: {
    changeCity: (state, action: PayloadAction<City>) => {
      state.city = action.payload;
    },
    loadOffers: (state, action: PayloadAction<Offer[]>) => {
      state.offers = action.payload;
    },
    setOffersLoadingStatus: (state, action: PayloadAction<boolean>) => {
      state.isOffersLoading = action.payload;
    },
  }
});

const mainActions = mainSlice.actions;

export {mainActions, mainSlice};
