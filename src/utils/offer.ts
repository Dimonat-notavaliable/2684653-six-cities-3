import { City, Offer } from '../types/offer';
import { offers } from '../mocks/offers';
import { SortType } from '../const';

const getPriceComparator = (reverse: boolean = false) => {
  if (reverse) {
    return (offerA: Offer, offerB: Offer) => offerB.price - offerA.price;
  }
  return (offerA: Offer, offerB: Offer) => offerA.price - offerB.price;
};

const compareOfferRating = (offerA: Offer, offerB: Offer) => offerB.rating - offerA.rating;

export const getCityOffers = (city: City): Offer[] => offers.filter((offer) => offer.city.name === city.name);

export const offerSort = {
  [SortType.Default]: null,
  [SortType.PriceLowHigh]: getPriceComparator(),
  [SortType.PriceHighLow]: getPriceComparator(true),
  [SortType.Rating]: compareOfferRating
};
