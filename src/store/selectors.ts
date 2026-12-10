import { State } from '../types/state';

const selectOffers = (state: State) => state.main.offers;
const selectCity = (state: State) => state.main.city;
const selectIsOffersLoading = (state: State) => state.main.isOffersLoading;
const mainSelectors = {
  selectOffers,
  selectCity,
  selectIsOffersLoading,
};

const selectCurrentUser = (state: State) => state.user.currentUser;
const selectAuthorizationStatus = (state: State) => state.user.authorizationStatus;
const userSelectors = {
  selectCurrentUser,
  selectAuthorizationStatus,
};

const selectCurrentOffer = (state: State) => state.offer.currentOffer;
const selectIsOfferLoading = (state: State) => state.offer.isOfferLoading;
const offerSelectors = {
  selectCurrentOffer,
  selectIsOfferLoading
};

export {mainSelectors, userSelectors, offerSelectors};
