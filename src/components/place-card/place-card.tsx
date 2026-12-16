import { Offer } from '../../types/offer';
import { AuthorizationStatus, MAX_OFFER_RATING, PlaceCardType } from '../../const';
import { capitalize } from '../../utils/utils';
import { ImageSize } from '../../types/common';
import { NavLink, useNavigate } from 'react-router-dom';
import { AppRoute } from '../../const';
import { memo } from 'react';
import { favoriteActions } from '../../store/slices/favorite';
import { useActionCreators, useAppSelector } from '../../hooks';
import { favoriteSelectors, userSelectors } from '../../store/selectors';

type PlaceCardProps = {
  offer: Offer;
  type: PlaceCardType;
  onHover?: (id?: string) => void;
}

const PlaceImageSize: Record<PlaceCardType, ImageSize> = {
  [PlaceCardType.Main]: {
    Width: 260,
    Height: 200
  },
  [PlaceCardType.Favorites] : {
    Width: 150,
    Height: 110
  },
  [PlaceCardType.Offer]: {
    Width: 260,
    Height: 200
  }
};

const getPlaceCardState = (cardType: PlaceCardType) => {
  let articleClassName = '';
  let imageClassName = '';
  let infoClassName = '';

  if (cardType === PlaceCardType.Main) {
    articleClassName = 'cities__card place-card';
    imageClassName = 'cities__image-wrapper place-card__image-wrapper';
  } else if (cardType === PlaceCardType.Favorites) {
    articleClassName = 'favorites__card place-card';
    imageClassName = 'favorites__image-wrapper place-card__image-wrapper';
    infoClassName = ' favorites__card-info';
  } else if (cardType === PlaceCardType.Offer) {
    articleClassName = 'near-places__card place-card';
    imageClassName = 'near-places__image-wrapper place-card__image-wrapper';
  }

  return {articleClassName, imageClassName, infoClassName};
};


const PlaceCard = memo(({offer, type, onHover}: PlaceCardProps): JSX.Element => {
  const {articleClassName, imageClassName, infoClassName} = getPlaceCardState(type);

  const offerPercentRating = Math.round((offer.rating / MAX_OFFER_RATING) * 100);

  const navigate = useNavigate();
  const authorizationStatus = useAppSelector(userSelectors.selectAuthorizationStatus);
  const isFavoritePending = useAppSelector(favoriteSelectors.selectIsFavoritePending(offer.id));
  const {postFavoriteAction} = useActionCreators(favoriteActions);

  const handleMouseEnter = onHover ? () => {
    onHover(offer.id);
  } : undefined;

  const handleMouseLeave = onHover ? () => {
    onHover();
  } : undefined;

  const handleFavoriteClick: React.MouseEventHandler<HTMLButtonElement> = (evt) => {
    evt.preventDefault();
    if (authorizationStatus === AuthorizationStatus.NoAuth) {
      navigate(AppRoute.Login);
    } else {
      postFavoriteAction({
        offerId: offer.id,
        status: offer.isFavorite ? 0 : 1
      });
    }
  };

  return (
    <NavLink to={`${AppRoute.Offer.split(':')[0]}${offer.id}`}>
      <article
        className={articleClassName}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
      >
        {
          offer.isPremium && (
            <div className="place-card__mark">
              <span>Premium</span>
            </div>
          )
        }
        <div className={imageClassName}>
          <img className="place-card__image" src={offer.previewImage} width={PlaceImageSize[type].Width} height={PlaceImageSize[type].Height} alt="Place image" />
        </div>
        <div className={`place-card__info${infoClassName}`}>
          <div className="place-card__price-wrapper">
            <div className="place-card__price">
              <b className="place-card__price-value">&euro;{offer.price}</b>
              <span className="place-card__price-text">&#47;&nbsp;night</span>
            </div>
            <button
              className={`place-card__bookmark-button button${offer.isFavorite ? ' place-card__bookmark-button--active' : ''}`}
              type="button"
              disabled={isFavoritePending}
              onClick={handleFavoriteClick}
            >
              <svg className="place-card__bookmark-icon" width="18" height="19">
                <use xlinkHref="#icon-bookmark"></use>
              </svg>
              <span className="visually-hidden">{offer.isFavorite ? 'In bookmarks' : 'To bookmarks'}</span>
            </button>
          </div>
          <div className="place-card__rating rating">
            <div className="place-card__stars rating__stars">
              <span style={{width: `${offerPercentRating}%`}}></span>
              <span className="visually-hidden">Rating</span>
            </div>
          </div>
          <h2 className="place-card__name">
            {offer.title}
          </h2>
          <p className="place-card__type">{capitalize(offer.type)}</p>
        </div>
      </article>
    </NavLink>
  );
});

PlaceCard.displayName = 'PlaceCard';

export default PlaceCard;
