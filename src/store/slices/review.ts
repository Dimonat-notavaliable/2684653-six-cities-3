import { createSlice } from '@reduxjs/toolkit';
import { RequestStatus } from '../../const';
import { fetchReviewsAction, postReviewAction } from '../api-action';
import { Comment } from '../../types/comment';

type ReviewState = {
  reviews: Comment[];
  status: RequestStatus;
};

const initialState: ReviewState = {
  reviews: [],
  status: RequestStatus.Idle
};

const reviewSlice = createSlice({
  extraReducers: (builder) => {
    builder
      .addCase(fetchReviewsAction.pending, (state) => {
        state.status = RequestStatus.Loading;
      })
      .addCase(fetchReviewsAction.fulfilled, (state, action) => {
        state.reviews = action.payload;
        state.status = RequestStatus.Success;
      })
      .addCase(fetchReviewsAction.rejected, (state) => {
        state.status = RequestStatus.Failed;
      })
      .addCase(postReviewAction.pending, (state) => {
        state.status = RequestStatus.Loading;
      })
      .addCase(postReviewAction.fulfilled, (state, action) => {
        state.status = RequestStatus.Success;
        state.reviews.push(action.payload);
      })
      .addCase(postReviewAction.rejected, (state) => {
        state.status = RequestStatus.Failed;
      });
  },
  initialState,
  name: 'review',
  reducers: {}
});

const reviewActions = {...reviewSlice.actions, fetchReviewsAction, postReviewAction};

export {reviewActions, reviewSlice};
