import { City, Offer } from '../types/offer';
import { offers } from '../mocks/offers';

export const getCityOffers = (city: City): Offer[] => offers.filter((offer) => offer.city.name === city.name);
