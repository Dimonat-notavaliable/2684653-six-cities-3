import { City } from './types/offer';

export const MAX_OFFER_RATING: number = 5;
export const DEFAULT_MAP_ZOOM: number = 12;

export enum AppRoute {
  Root = '/',
  Login = '/login',
  Favorites = '/favorites',
  Offer = '/offer/:id'
}

export enum PlaceCardType {
  Main = 'main',
  Favorites = 'favorites',
  Offer = 'offer'
}

export enum PlacesListType {
  Main = 'main',
  Offer = 'offer'
}

export enum AuthorizationStatus {
  Auth = 'AUTH',
  NoAuth = 'NO_AUTH',
  Unknown = 'UNKNOWN'
}

export enum SortType {
  Default = 'DEFAULT',
  PriceLowHigh = 'PRICE_LOW_HIGH',
  PriceHighLow = 'PRICE_HIGH_LOW',
  Rating = 'RATING'
}

export enum APIRoute {
  Offers = '/offers',
  Login = '/login',
  Logout = '/logout',
  Comments = '/comments',
  Favorite = '/favorite'
}

export enum RequestStatus {
  Idle, Loading, Success, Failed
}

export const URL_MARKER_DEFAULT = './img/pin.svg';

export const URL_MARKER_CURRENT = './img/pin-active.svg';

export const Cities: readonly City[] = [
  {
    name: 'Paris',
    location: {
      latitude: 48.8567,
      longitude: 2.3522,
      zoom: 13
    }
  },
  {
    name: 'Cologne',
    location: {
      latitude: 50.935173,
      longitude: 6.953101,
      zoom: 13
    }
  },
  {
    name: 'Brussels',
    location: {
      latitude: 50.85045,
      longitude: 4.34878,
      zoom: 13
    }
  },
  {
    name: 'Amsterdam',
    location: {
      latitude: 52.37278,
      longitude: 4.89361,
      zoom: 13
    }
  },
  {
    name: 'Hamburg',
    location: {
      latitude: 53.551086,
      longitude: 9.993682,
      zoom: 13
    }
  },
  {
    name: 'Dusseldorf',
    location: {
      latitude: 51.233334,
      longitude: 6.783333,
      zoom: 13
    }
  }
];
