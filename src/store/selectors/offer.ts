import { State } from '../../types/state';

const selectOffers = (state: State) => state.offers;
const selectCity = (state: State) => state.city;
const selectAuthorizationStatus = (state: State) => state.authorizationStatus;

export {selectOffers, selectCity, selectAuthorizationStatus};
