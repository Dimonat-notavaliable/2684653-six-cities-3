import { PayloadAction, createSlice } from '@reduxjs/toolkit';
import { Cities, RequestStatus } from '../../const';
import { Offer, City } from '../../types/offer';
import { fetchOffersAction, postFavoriteAction } from '../api-action';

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
      })
      .addCase(postFavoriteAction.fulfilled, (state, action) => {
        const offer = state.offers.find((value) => value.id === action.payload.id);
        if (offer && offer.isFavorite !== action.payload.isFavorite) {
          offer.isFavorite = action.payload.isFavorite;
        }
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
