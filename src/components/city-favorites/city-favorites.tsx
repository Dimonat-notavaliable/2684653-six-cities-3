import { Offer } from '../../types/offer';
import { PlaceCardType } from '../../const';
import PlaceCard from '../place-card';

type CityFavoritesProps = {
  city: string;
  offers: Offer[];
}

export default function CityFavorites({city, offers}: CityFavoritesProps): JSX.Element {
  return (
    <li className="favorites__locations-items">
      <div className="favorites__locations locations locations--current">
        <div className="locations__item">
          <a className="locations__item-link" href="#">
            <span>{city}</span>
          </a>
        </div>
      </div>
      <div className="favorites__places">
        {
          offers.map((offer) => (
            <PlaceCard
              key={offer.id}
              type={PlaceCardType.Favorites}
              offer={offer}
            />
          ))
        }
      </div>
    </li>
  );
}
