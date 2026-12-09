import { createAction } from '@reduxjs/toolkit';
import { City, Offer } from '../types/offer';
import { AuthorizationStatus } from '../const';

export const changeCity = createAction<City>('main/changeCity');
export const loadOffers = createAction<Offer[]>('main/loadOffers');
export const setOffersLoadingStatus = createAction<boolean>('main/setOffersLoadingStatus');

export const requireAuthorization = createAction<AuthorizationStatus>('user/requireAuthorization');
