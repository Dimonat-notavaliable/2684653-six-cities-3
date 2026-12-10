import { createAsyncThunk } from '@reduxjs/toolkit';
import { AppDispatch, State } from '../types/state';
import { AxiosInstance } from 'axios';
import { APIRoute, AppRoute, AuthorizationStatus } from '../const';
import { AuthData } from '../types/auth-data';
import { UserData } from '../types/user-data';
import { dropToken, saveToken } from '../services/token';
import { DetailedOffer, Offer } from '../types/offer';
import { userActions } from './slices/user';
import { redirectToRoute } from './redirect-action';
import { Comment } from '../types/comment';

type AppThunkConfig = {
  dispatch: AppDispatch;
  state: State;
  extra: AxiosInstance;
}
const createAppAsyncThunk = createAsyncThunk.withTypes<AppThunkConfig>();

export const fetchOffersAction = createAppAsyncThunk<Offer[], undefined>(
  'main/fetchOffers',
  async (_arg, {extra: api}) => {
    const response = await api.get<Offer[]>(APIRoute.Offers);
    return response.data;
  }
);

export const fetchOfferAction = createAppAsyncThunk<DetailedOffer, DetailedOffer['id']>(
  'offer/fetchOffer',
  async (offerId, {extra: api}) => {
    const response = await api.get<DetailedOffer>(`${APIRoute.Offers}/${offerId}`);
    return response.data;
  }
);

export const fetchNearbyAction = createAppAsyncThunk<Offer[], DetailedOffer['id']>(
  'offer/fetchNearby',
  async (offerId, {extra: api}) => {
    const response = await api.get<Offer[]>(`${APIRoute.Offers}/${offerId}/nearby`);
    return response.data;
  }
);

export const fetchReviewsAction = createAppAsyncThunk<Comment[], DetailedOffer['id']>(
  'review/fetchReviews',
  async (offerId, {extra: api}) => {
    const response = await api.get<Comment[]>(`${APIRoute.Comments}/${offerId}`);
    return response.data;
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
