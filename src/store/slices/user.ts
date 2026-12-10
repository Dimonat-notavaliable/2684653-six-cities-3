import { PayloadAction, createSlice } from '@reduxjs/toolkit';
import { AuthorizationStatus } from '../../const';
import { UserData } from '../../types/user-data';

type UserState = {
  currentUser: UserData | null;
  authorizationStatus: AuthorizationStatus;
};

const initialState: UserState = {
  currentUser: null,
  authorizationStatus: AuthorizationStatus.Unknown,
};

const userSlice = createSlice({
  initialState,
  name: 'user',
  reducers: {
    requireAuthorization: (state, action: PayloadAction<AuthorizationStatus>) => {
      state.authorizationStatus = action.payload;
    },
    setCurrentUser: (state, action: PayloadAction<UserData | null>) => {
      state.currentUser = action.payload;
    },
  }
});

const userActions = userSlice.actions;

export {userActions, userSlice};
