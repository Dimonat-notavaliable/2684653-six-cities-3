import { PayloadAction, createSlice } from '@reduxjs/toolkit';
import { AuthorizationStatus, RequestStatus } from '../../const';
import { UserData } from '../../types/user-data';
import { checkAuthAction, loginAction, logoutAction } from '../api-action';

type UserState = {
  user: UserData | null;
  authorizationStatus: AuthorizationStatus;
  status: RequestStatus;
};

const initialState: UserState = {
  user: null,
  authorizationStatus: AuthorizationStatus.Unknown,
  status: RequestStatus.Idle
};

function processLoading(state: UserState) {
  state.status = RequestStatus.Loading;
}

function processSuccess(state: UserState, action: PayloadAction<UserData>) {
  state.user = action.payload;
  state.authorizationStatus = AuthorizationStatus.Auth;
  state.status = RequestStatus.Success;
}

function processFailure(state: UserState) {
  state.authorizationStatus = AuthorizationStatus.NoAuth;
  state.status = RequestStatus.Failed;
}

const userSlice = createSlice({
  extraReducers: (builder) => {
    builder
      .addCase(checkAuthAction.pending, processLoading)
      .addCase(checkAuthAction.fulfilled, processSuccess)
      .addCase(checkAuthAction.rejected, processFailure)
      .addCase(loginAction.pending, processLoading)
      .addCase(loginAction.fulfilled, processSuccess)
      .addCase(loginAction.rejected, processFailure)
      .addCase(logoutAction.fulfilled, (state) => {
        state.authorizationStatus = AuthorizationStatus.NoAuth;
        state.user = null;
      });
  },
  initialState,
  name: 'user',
  reducers: {}
});

const userActions = {...userSlice.actions, checkAuthAction, loginAction, logoutAction};

export {userActions, userSlice};
