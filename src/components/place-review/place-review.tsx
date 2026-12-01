import { MAX_OFFER_RATING } from '../../const';
import { Comment } from '../../types/comment';

type PlaceReviewProps = {
  review: Comment;
}

export default function PlaceReview({review}: PlaceReviewProps): JSX.Element {
  const {date, user, comment, rating} = review;

  const reviewPercentRating = Math.round((rating / MAX_OFFER_RATING) * 100);
  return (
    <li className="reviews__item">
      <div className="reviews__user user">
        <div className="reviews__avatar-wrapper user__avatar-wrapper">
          <img className="reviews__avatar user__avatar" src={user.avatarUrl} width="54" height="54" alt="Reviews avatar" />
        </div>
        <span className="reviews__user-name">{user.name}</span>
      </div>
      <div className="reviews__info">
        <div className="reviews__rating rating">
          <div className="reviews__stars rating__stars">
            <span style={{width: `${reviewPercentRating}%`}}></span>
            <span className="visually-hidden">Rating</span>
          </div>
        </div>
        <p className="reviews__text">{comment}</p>
        <time className="reviews__time" dateTime={date}>April 2019</time>
      </div>
    </li>
  );
}
