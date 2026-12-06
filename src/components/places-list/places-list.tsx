import { Offer } from '../../types/offer';
import PlaceCard from '../place-card';
import { PlaceCardType } from '../../const';

type PlacesListProps = {
  offers: Offer[];
  onListCardHover: (id?: string) => void;
}

export default function PlacesList({offers, onListCardHover}: PlacesListProps): JSX.Element {
  const handleCardHover = (offerId?: string) => {
    onListCardHover(offerId);
  };

  return (
    <div className="cities__places-list places__list tabs__content">
      {
        offers.map(
          (offer) => (
            <PlaceCard
              key={offer.id}
              offer={offer}
              type={PlaceCardType.Main}
              onHover={handleCardHover}
            />
          )
        )
      }
    </div>
  );
}
