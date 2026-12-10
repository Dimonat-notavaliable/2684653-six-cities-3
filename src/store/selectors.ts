import { State } from '../types/state';

const selectOffers = (state: State) => state.main.offers;
const selectCity = (state: State) => state.main.city;
const selectIsOffersLoading = (state: State) => state.main.isOffersLoading;

const selectCurrentUser = (state: State) => state.user.currentUser;
const selectAuthorizationStatus = (state: State) => state.user.authorizationStatus;

export {selectOffers, selectCity, selectAuthorizationStatus, selectIsOffersLoading, selectCurrentUser};
