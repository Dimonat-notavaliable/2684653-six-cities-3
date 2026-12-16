import { State } from '../types/state';
import { Offer } from '../types/offer';

const selectOffers = (state: State) => state.main.offers;
const selectCity = (state: State) => state.main.city;
const selectMainStatus = (state: State) => state.main.status;
const mainSelectors = {
  selectOffers,
  selectCity,
  selectStatus: selectMainStatus,
};

const selectUser = (state: State) => state.user.user;
const selectAuthorizationStatus = (state: State) => state.user.authorizationStatus;
const selectUserStatus = (state: State) => state.user.status;
const userSelectors = {
  selectUser,
  selectAuthorizationStatus,
  selectStatus: selectUserStatus
};

const selectOffer = (state: State) => state.offer.offer;
const selectOfferStatus = (state: State) => state.offer.status;
const selectNearbyOffers = (state: State) => state.offer.nearby;
const offerSelectors = {
  selectOffer,
  selectNearbyOffers,
  selectStatus: selectOfferStatus
};

const selectReviews = (state: State) => state.review.reviews;
const selectReviewStatus = (state: State) => state.review.status;
const reviewSelectors = {
  selectReviews,
  selectStatus: selectReviewStatus
};

const selectFavorites = (state: State) => state.favorite.favorites;
const selectFavoritesCount = (state: State) => state.favorite.favorites.length;
const selectFavoriteStatus = (state: State) => state.favorite.status;
const selectIsFavoritePending = (offerId: Offer['id']) => (state: State) => state.favorite.pendingFavorites.includes(offerId);
const favoriteSelectors = {
  selectFavorites,
  selectFavoritesCount,
  selectIsFavoritePending,
  selectStatus: selectFavoriteStatus
};

export {mainSelectors, userSelectors, offerSelectors, reviewSelectors, favoriteSelectors};
