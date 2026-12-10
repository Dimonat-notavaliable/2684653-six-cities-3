import { createAsyncThunk } from '@reduxjs/toolkit';
import { AppDispatch, State } from '../types/state';
import { AxiosInstance } from 'axios';
import { APIRoute, AppRoute, AuthorizationStatus } from '../const';
import { AuthData } from '../types/auth-data';
import { UserData } from '../types/user-data';
import { dropToken, saveToken } from '../services/token';
import { DetailedOffer, Offer } from '../types/offer';
import { mainActions } from './slices/main';
import { userActions } from './slices/user';
import { redirectToRoute } from './redirect-action';
import { offerActions } from './slices/offer';

type AppThunkConfig = {
  dispatch: AppDispatch;
  state: State;
  extra: AxiosInstance;
}

export const fetchOffersAction = createAsyncThunk<void, undefined, AppThunkConfig>(
  'data/fetchOffers',
  async (_arg, {dispatch, extra: api}) => {
    dispatch(mainActions.setOffersLoadingStatus(true));
    const {data} = await api.get<Offer[]>(APIRoute.Offers);
    dispatch(mainActions.setOffersLoadingStatus(false));
    dispatch(mainActions.loadOffers(data));
  }
);

export const fetchDetailedOfferAction = createAsyncThunk<void, DetailedOffer['id'], AppThunkConfig>(
  'data/fetchDetailedOffer',
  async (offerId, {dispatch, extra: api}) => {
    try {
      dispatch(offerActions.setOfferLoadingStatus(true));
      const {data} = await api.get<DetailedOffer>(`${APIRoute.Offers}/${offerId}`);
      dispatch(offerActions.setCurrentOffer(data));
    } catch {
      dispatch(offerActions.setCurrentOffer(null));
    } finally {
      dispatch(offerActions.setOfferLoadingStatus(false));
    }
  }
);

export const checkAuthAction = createAsyncThunk<void, undefined, AppThunkConfig>(
  'user/checkAuth',
  async (_arg, {dispatch, extra: api}) => {
    try {
      const {data} = await api.get<UserData>(APIRoute.Login);
      dispatch(userActions.setCurrentUser(data));
      dispatch(userActions.requireAuthorization(AuthorizationStatus.Auth));
    } catch {
      dispatch(userActions.requireAuthorization(AuthorizationStatus.NoAuth));
    }
  }
);

export const loginAction = createAsyncThunk<void, AuthData, AppThunkConfig>(
  'user/login',
  async ({email, password}, {dispatch, extra: api}) => {
    const {data} = await api.post<UserData>(APIRoute.Login, {email, password});

    saveToken(data.token);
    dispatch(userActions.setCurrentUser(data));
    dispatch(userActions.requireAuthorization(AuthorizationStatus.Auth));
    dispatch(redirectToRoute(AppRoute.Root));
  }
);

export const logoutAction = createAsyncThunk<void, undefined, AppThunkConfig>(
  'user/logout',
  async (_arg, {dispatch, extra: api}) => {
    await api.delete(APIRoute.Logout);

    dropToken();
    dispatch(userActions.setCurrentUser(null));
    dispatch(userActions.requireAuthorization(AuthorizationStatus.NoAuth));
  }
);
