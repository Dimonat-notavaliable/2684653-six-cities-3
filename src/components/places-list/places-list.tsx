import { useState } from 'react';
import { Offer } from '../../types/offer';
import PlaceCard from '../place-card';
import { PlaceCardType } from '../../const';

type PlacesListProps = {
  offers: Offer[];
}

export default function PlacesList({offers}: PlacesListProps): JSX.Element {
  const defaultActive: string = (offers.length > 0) ? offers[0].id : '';

  const [activeCard, setActiveCard] = useState(defaultActive);

  return (
    <div className="cities__places-list places__list tabs__content">
      {
        offers.map(
          (offer) => (
            <PlaceCard
              key={offer.id}
              offer={offer}
              type={PlaceCardType.Main}
              onHover={() => setActiveCard(offer.id)}
            />
          )
        )
      }
    </div>
  );
}
