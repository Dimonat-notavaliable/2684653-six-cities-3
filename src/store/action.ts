import { createAction } from '@reduxjs/toolkit';
import { City, Offer } from '../types/offer';
import { AppRoute, AuthorizationStatus } from '../const';

export const changeCity = createAction<City>('main/changeCity');
export const loadOffers = createAction<Offer[]>('main/loadOffers');
export const setOffersLoadingStatus = createAction<boolean>('main/setOffersLoadingStatus');
export const redirectToRoute = createAction<AppRoute>('main/redirectToRoute');

export const requireAuthorization = createAction<AuthorizationStatus>('user/requireAuthorization');
