import { PayloadAction, createSlice } from '@reduxjs/toolkit';
import { Cities, RequestStatus } from '../../const';
import { Offer, City } from '../../types/offer';
import { fetchOffersAction } from '../api-action';

type MainState = {
  city: City;
  offers: Offer[];
  status: RequestStatus;
};

const initialState: MainState = {
  city: Cities[0],
  offers: [],
  status: RequestStatus.Idle
};

const mainSlice = createSlice({
  extraReducers: (builder) => {
    builder
      .addCase(fetchOffersAction.pending, (state) => {
        state.status = RequestStatus.Loading;
      })
      .addCase(fetchOffersAction.fulfilled, (state, action) => {
        state.status = RequestStatus.Success;
        state.offers = action.payload;
      })
      .addCase(fetchOffersAction.rejected, (state) => {
        state.status = RequestStatus.Failed;
      });
  },
  initialState,
  name: 'main',
  reducers: {
    changeCity: (state, action: PayloadAction<City>) => {
      state.city = action.payload;
    }
  }
});

const mainActions = {...mainSlice.actions, fetchOffersAction};

export {mainActions, mainSlice};
