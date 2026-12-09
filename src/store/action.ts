import { createAction } from '@reduxjs/toolkit';
import { City } from '../types/offer';
import { AuthorizationStatus } from '../const';

export const changeCity = createAction<City>('main/changeCity');
export const loadOffers = createAction('main/loadOffers');
export const requireAuthorization = createAction<AuthorizationStatus>('user/requireAuthorization');
