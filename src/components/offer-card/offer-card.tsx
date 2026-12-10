import ReviewForm from '../review-form';
import ReviewsList from '../reviews-list';
import { DetailedOffer } from '../../types/offer';
import { capitalize } from '../../utils/utils';
import { APIRoute, AuthorizationStatus, MAX_OFFER_RATING } from '../../const';
import { Circles } from 'react-loader-spinner';
import { useAppSelector } from '../../hooks';
import { userSelectors } from '../../store/selectors';
import useComments from '../../hooks/use-comments';
import { UserReview } from '../../types/comment';
import { api } from '../../store';

type OfferProps = {
  offer: DetailedOffer;
}

export default function OfferCard({offer}: OfferProps): JSX.Element {
  const offerPercentRating = Math.round((offer.rating / MAX_OFFER_RATING) * 100);
  const authorizationStatus = useAppSelector(userSelectors.selectAuthorizationStatus);

  const {comments, isLoading: isCommentsLoading} = useComments(offer.id);

  const handleReviewSubmit = (
    {rating, review}: UserReview,
    onResult: (ok: boolean) => void
  ) => {
    api.post(`${APIRoute.Comments}/${offer.id}`, {comment: review, rating: Number(rating)})
      .then(() => onResult(true))
      .catch(() => onResult(false));
  };

  return (
    <div className="offer__container container">
      <div className="offer__wrapper">
        {
          offer.isPremium && (
            <div className="offer__mark">
              <span>Premium</span>
            </div>
          )
        }
        <div className="offer__name-wrapper">
          <h1 className="offer__name">
            {offer.title}
          </h1>
          <button className={`offer__bookmark-button button${offer.isFavorite ? ' offer__bookmark-button--active' : ''}`} type="button">
            <svg className="offer__bookmark-icon" width="31" height="33">
              <use xlinkHref="#icon-bookmark"></use>
            </svg>
            <span className="visually-hidden">To bookmarks</span>
          </button>
        </div>
        <div className="offer__rating rating">
          <div className="offer__stars rating__stars">
            <span style={{width: `${offerPercentRating}%`}}></span>
            <span className="visually-hidden">Rating</span>
          </div>
          <span className="offer__rating-value rating__value">{offer.rating}</span>
        </div>
        <ul className="offer__features">
          <li className="offer__feature offer__feature--entire">
            {capitalize(offer.type)}
          </li>
          <li className="offer__feature offer__feature--bedrooms">
            {offer.bedrooms} Bedrooms
          </li>
          <li className="offer__feature offer__feature--adults">
            Max {offer.maxAdults} adults
          </li>
        </ul>
        <div className="offer__price">
          <b className="offer__price-value">&euro;{offer.price}</b>
          <span className="offer__price-text">&nbsp;night</span>
        </div>
        <div className="offer__inside">
          <h2 className="offer__inside-title">What&apos;s inside</h2>
          <ul className="offer__inside-list">
            {
              offer.goods.map((good: string) => (
                <li className="offer__inside-item" key={good.toLowerCase().replaceAll(' ', '-')}>
                  {good}
                </li>
              ))
            }
          </ul>
        </div>
        <div className="offer__host">
          <h2 className="offer__host-title">Meet the host</h2>
          <div className="offer__host-user user">
            <div className="offer__avatar-wrapper offer__avatar-wrapper--pro user__avatar-wrapper">
              <img className="offer__avatar user__avatar" src="img/avatar-angelina.jpg" width="74" height="74" alt="Host avatar" />
            </div>
            <span className="offer__user-name">{offer.host.name}</span>
            {
              offer.host.isPro && (
                <span className="offer__user-status">
                  Pro
                </span>
              )
            }
          </div>
          <div className="offer__description">
            <p className="offer__text">{offer.description}</p>
          </div>
        </div>
        <section className="offer__reviews reviews">
          {isCommentsLoading && <Circles />}
          {!isCommentsLoading && <ReviewsList comments={comments} />}
          {!isCommentsLoading && authorizationStatus === AuthorizationStatus.Auth && <ReviewForm handleFormSubmit={handleReviewSubmit} />}
        </section>
      </div>
    </div>
  );
}
