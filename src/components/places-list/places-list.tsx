import { useState } from 'react';
import { Offer } from '../../types/offer';
import PlaceCard from '../place-card';
import { PlaceCardType } from '../../const';
import { Nullable } from 'vitest';

type PlacesListProps = {
  offers: Offer[];
}

export default function PlacesList({offers}: PlacesListProps): JSX.Element {
  const [activeCard, setActiveCard] = useState<Nullable<string>>(null);

  const handleCardHover = (offerId?: string) => {
    setActiveCard(offerId || null);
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
