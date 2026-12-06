import Review from '../review/review';
import { Comment } from '../../types/comment';

type ReviewsListProps = {
  comments: Comment[];
}

export default function ReviewsList({comments}: ReviewsListProps): JSX.Element {
  return (
    <>
      <h2 className="reviews__title">Reviews &middot; <span className="reviews__amount">{comments.length}</span></h2>
      <ul className="reviews__list">
        {
          comments.map(
            (comment) => <Review key={comment.id} review={comment} />
          )
        }
      </ul>
    </>
  );
}
