import Review from '../review/review';
import { useAppSelector } from '../../hooks';
import { reviewSelectors } from '../../store/selectors';

export default function ReviewsList(): JSX.Element {
  const reviews = useAppSelector(reviewSelectors.selectReviews);

  return (
    <>
      <h2 className="reviews__title">Reviews &middot; <span className="reviews__amount">{reviews.length}</span></h2>
      <ul className="reviews__list">
        {
          reviews.map(
            (comment) => <Review key={comment.id} review={comment} />
          )
        }
      </ul>
    </>
  );
}
