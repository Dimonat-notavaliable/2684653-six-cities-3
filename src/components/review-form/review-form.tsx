import { useState, ReactEventHandler } from 'react';
import { useActionCreators, useAppSelector } from '../../hooks';
import { reviewActions } from '../../store/slices/review';
import { offerSelectors } from '../../store/selectors';

type StarInputProps = {
  id: string;
  value: number;
  title: string;
  checked?: boolean;
  onChange?: ReactEventHandler<HTMLInputElement>;
}

const Ratings = [
  {value: 5, title: 'perfect'},
  {value: 4, title: 'good'},
  {value: 3, title: 'not bad'},
  {value: 2, title: 'badly'},
  {value: 1, title: 'terribly'}
];

function StarInput({id, value, title, checked, onChange}: StarInputProps): JSX.Element {
  return (
    <>
      <input
        className="form__rating-input visually-hidden"
        name="rating"
        value={value}
        id={id}
        type="radio"
        checked={checked}
        onChange={onChange}
      />
      <label htmlFor={id} className="reviews__rating-label form__rating-label" title={title}>
        <svg className="form__star-image" width="37" height="33">
          <use xlinkHref="#icon-star"></use>
        </svg>
      </label>
    </>
  );
}

export default function ReviewForm(): JSX.Element {
  const [userReview, setUserReview] = useState({
    rating: 0,
    review: ''
  });

  const offer = useAppSelector(offerSelectors.selectOffer);
  const {postReviewAction} = useActionCreators(reviewActions);

  const handleChange: ReactEventHandler<HTMLInputElement | HTMLTextAreaElement> = (evt) => {
    const {name, value} = evt.currentTarget;
    setUserReview({...userReview, [name]: value});
  };

  const handleSubmit: ReactEventHandler<HTMLFormElement> = (evt) => {
    evt.preventDefault();

    if (offer && userReview.rating && userReview.review) {
      postReviewAction({
        offerId: offer.id,
        body: userReview
      })
        .unwrap()
        .then(() =>
          setUserReview({
            rating: 0,
            review: ''
          })
        );
    }

  };

  return (
    <form
      className="reviews__form form"
      action="" method="post"
      onSubmit={handleSubmit}
    >
      <label className="reviews__label form__label" htmlFor="review">Your review</label>
      <div className="reviews__rating-form form__rating">
        {
          Ratings.map(
            ({value, title}) => (
              <StarInput
                key={`${value}-stars`}
                id={`${value}-stars`}
                value={value}
                title={title}
                checked={value === Number(userReview.rating)}
                onChange={handleChange}
              />
            )
          )
        }
      </div>
      <textarea
        className="reviews__textarea form__textarea"
        id="review" name="review"
        placeholder="Tell how was your stay, what you like and what can be improved"
        value={userReview.review}
        onChange={handleChange}
      >
      </textarea>
      <div className="reviews__button-wrapper">
        <p className="reviews__help">
          To submit review please make sure to set <span className="reviews__star">rating</span> and describe your stay with at least <b className="reviews__text-amount">50 characters</b>.
        </p>
        <button
          className="reviews__submit form__submit button"
          type="submit"
          disabled={userReview.review.length < 50 || userReview.rating === 0}
        >
          Submit
        </button>
      </div>
    </form>
  );
}
