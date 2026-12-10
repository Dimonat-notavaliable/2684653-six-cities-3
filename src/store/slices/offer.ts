import { PayloadAction, createSlice } from '@reduxjs/toolkit';
import { DetailedOffer } from '../../types/offer';

type OfferState = {
  currentOffer: DetailedOffer | null;
  isOfferLoading: boolean;
};

const initialState: OfferState = {
  currentOffer: null,
  isOfferLoading: false
};

const offerSlice = createSlice({
  initialState,
  name: 'offer',
  reducers: {
    setCurrentOffer: (state, action: PayloadAction<DetailedOffer | null>) => {
      state.currentOffer = action.payload;
    },
    setOfferLoadingStatus: (state, action: PayloadAction<boolean>) => {
      state.isOfferLoading = action.payload;
    },
  }
});

const offerActions = offerSlice.actions;

export {offerActions, offerSlice};
