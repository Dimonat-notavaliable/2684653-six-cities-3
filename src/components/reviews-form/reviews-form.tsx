import { useState } from 'react';

type StarInputProps = {
  id: string;
  value: number;
  title: string;
  checked?: boolean;
  onChange?: () => void;
}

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

export default function ReviewForm() {
  const [userReview, setUserReview] = useState({
    rating: 0,
    review: ''
  });

  return (
    <form className="reviews__form form" action="#" method="post">
      <label className="reviews__label form__label" htmlFor="review">Your review</label>
      <div className="reviews__rating-form form__rating">
        <StarInput
          id='5-stars'
          value={5}
          title='perfect'
          checked={userReview.rating === 5}
          onChange={() => setUserReview({...userReview, rating: 5})}
        />

        <StarInput
          id='4-stars'
          value={4}
          title='good'
          checked={userReview.rating === 4}
          onChange={() => setUserReview({...userReview, rating: 4})}
        />

        <StarInput
          id='3-stars'
          value={3}
          title='not bad'
          checked={userReview.rating === 3}
          onChange={() => setUserReview({...userReview, rating: 3})}
        />

        <StarInput
          id='2-stars'
          value={2}
          title='badly'
          checked={userReview.rating === 2}
          onChange={() => setUserReview({...userReview, rating: 2})}
        />

        <StarInput
          id='1-star'
          value={1}
          title='terribly'
          checked={userReview.rating === 1}
          onChange={() => setUserReview({...userReview, rating: 1})}
        />
      </div>
      <textarea
        className="reviews__textarea form__textarea"
        id="review" name="review"
        placeholder="Tell how was your stay, what you like and what can be improved"
        value={userReview.review}
        onChange={(e) => setUserReview({...userReview, review: e.target.value})}
      >
      </textarea>
      <div className="reviews__button-wrapper">
        <p className="reviews__help">
          To submit review please make sure to set <span className="reviews__star">rating</span> and describe your stay with at least <b className="reviews__text-amount">50 characters</b>.
        </p>
        <button className="reviews__submit form__submit button" type="submit" disabled>Submit</button>
      </div>
    </form>
  );
}
