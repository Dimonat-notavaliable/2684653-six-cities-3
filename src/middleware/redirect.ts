import { Middleware, PayloadAction } from '@reduxjs/toolkit';
import { Reducer } from '../types/state';
import browserHistory from '../browser-history';


export const redirect: Middleware<unknown, Reducer> = () => (next) => (action: PayloadAction<string>) => {
  if (action.type === 'main/redirectToRoute') {
    browserHistory.push(action.payload);
  }

  return next(action);
};
