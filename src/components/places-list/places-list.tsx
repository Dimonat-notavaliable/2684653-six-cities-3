import { Offer } from '../../types/offer';
import PlaceCard from '../place-card';
import { PlaceCardType, PlacesListType } from '../../const';
import { memo } from 'react';

type PlacesListProps = {
  offers: Offer[];
  type: PlacesListType;
  onListCardHover?: (id?: string) => void;
}

const getPlacesListState = (listType: PlacesListType) => {
  let listClassName = '';
  let cardType = PlaceCardType.Main;

  if (listType === PlacesListType.Main) {
    listClassName = 'cities__places-list places__list tabs__content';
  } else if (listType === PlacesListType.Offer) {
    listClassName = 'near-places__list places__list';
    cardType = PlaceCardType.Offer;
  }

  return {listClassName, cardType};
};

const PlacesList = memo(({offers, type, onListCardHover}: PlacesListProps): JSX.Element => {
  const {listClassName, cardType} = getPlacesListState(type);

  return (
    <div className={listClassName}>
      {
        offers.map(
          (offer) => (
            <PlaceCard
              key={offer.id}
              offer={offer}
              type={cardType}
              onHover={onListCardHover}
            />
          )
        )
      }
    </div>
  );
});

PlacesList.displayName = 'PlacesList';

export default PlacesList;
