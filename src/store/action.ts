import { createAction } from '@reduxjs/toolkit';
import { City } from '../types/offer';

export const changeCity = createAction<City>('main/changeCity');
export const loadOffers = createAction('main/loadOffers');
