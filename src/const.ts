export const MAX_OFFER_RATING: number = 5;
export const DEFAULT_MAP_ZOOM: number = 12;

export const Setting = {
  PlacesFound: 300
};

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

export const URL_MARKER_DEFAULT = 'https://assets.htmlacademy.ru/content/intensive/javascript-1/demo/interactive-map/pin.svg';

export const URL_MARKER_CURRENT = 'https://assets.htmlacademy.ru/content/intensive/javascript-1/demo/interactive-map/main-pin.svg';

export const Locations: readonly string[] = ['Paris', 'Cologne', 'Brussels', 'Amsterdam', 'Hamburg', 'Dusseldorf'];
