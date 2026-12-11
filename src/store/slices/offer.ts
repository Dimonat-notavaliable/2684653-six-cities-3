import { createSlice } from '@reduxjs/toolkit';
import { DetailedOffer, Offer } from '../../types/offer';
import { RequestStatus } from '../../const';
import { fetchNearbyAction, fetchOfferAction } from '../api-action';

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
      });
  },
  initialState,
  name: 'offer',
  reducers: {}
});

const offerActions = {...offerSlice.actions, fetchOfferAction, fetchNearbyAction};

export {offerActions, offerSlice};
