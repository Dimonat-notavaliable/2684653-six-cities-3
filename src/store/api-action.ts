import { createAsyncThunk } from '@reduxjs/toolkit';
import { AppDispatch, State } from '../types/state';
import { AxiosInstance } from 'axios';
import { APIRoute } from '../const';
import { AuthData } from '../types/auth-data';
import { UserData } from '../types/user-data';
import { dropToken, saveToken } from '../services/token';
import { DetailedOffer, Offer } from '../types/offer';
import { Comment, UserReview } from '../types/comment';

type AppThunkConfig = {
  dispatch: AppDispatch;
  state: State;
  extra: AxiosInstance;
}
const createAppAsyncThunk = createAsyncThunk.withTypes<AppThunkConfig>();

export const fetchFavoritesAction = createAppAsyncThunk<Offer[], undefined>(
  'favorite/fetchFavorites',
  async (_arg, {extra: api}) => {
    const response = await api.get<Offer[]>(APIRoute.Favorite);
    return response.data;
  }
);

export const postFavoriteAction = createAppAsyncThunk<DetailedOffer, {offerId: Offer['id']; status: 0 | 1}>(
  'favorite/postFavorite',
  async ({offerId, status}, {extra: api}) => {
    const response = await api.post<DetailedOffer>(`${APIRoute.Favorite}/${offerId}/${status}`);
    return response.data;
  }
);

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

export const postReviewAction = createAppAsyncThunk<Comment, {offerId: DetailedOffer['id']; body: UserReview}>(
  'review/postReview',
  async ({offerId, body}, {extra: api}) => {
    const response = await api.post<Comment>(`${APIRoute.Comments}/${offerId}`, {comment: body.review, rating: Number(body.rating)});
    return response.data;
  }
);

export const checkAuthAction = createAppAsyncThunk<UserData, undefined>(
  'user/checkAuth',
  async (_arg, {extra: api, dispatch}) => {
    const response = await api.get<UserData>(APIRoute.Login);
    dispatch(fetchFavoritesAction());
    return response.data;
  }
);

export const loginAction = createAppAsyncThunk<UserData, AuthData>(
  'user/login',
  async ({email, password}, {extra: api, dispatch}) => {
    const response = await api.post<UserData>(APIRoute.Login, {email, password});
    dispatch(fetchFavoritesAction());
    saveToken(response.data.token);
    return response.data;
  }
);

export const logoutAction = createAppAsyncThunk<void, undefined>(
  'user/logout',
  async (_arg, {extra: api}) => {
    await api.delete(APIRoute.Logout);
    dropToken();
  }
);
