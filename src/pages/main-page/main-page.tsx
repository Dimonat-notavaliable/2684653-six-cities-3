import PlacesList from '../../components/places-list';
import CitiesList from '../../components/cities-list';
import Map from '../../components/map';
import PlacesSortForm from '../../components/places-sort-form';
import { Cities, PlacesListType } from '../../const';
import { City } from '../../types/offer';
import { useState } from 'react';
import { useAppDispatch, useAppSelector } from '../../hooks';
import { changeCity } from '../../store/action';
import { getCityOffers } from '../../utils/offer';

function MainPage(): JSX.Element {
  const [selectedOfferId, setSelectedOfferId] = useState<string | undefined>(undefined);

  const selectedCity = useAppSelector((state) => state.city);
  const cityOffers = getCityOffers(selectedCity);

  const dispatch = useAppDispatch();

  const handleListCardHover = (offerId?: string) => {
    setSelectedOfferId(offerId);
  };

  const handleCityClick = (city: City) => {
    dispatch(changeCity(city));
  };

  return (
    <main className="page__main page__main--index">
      <h1 className="visually-hidden">Cities</h1>
      <div className="tabs">
        <section className="locations container">
          <CitiesList cities={Cities} selectedCity={selectedCity} onCityClick={handleCityClick} />
        </section>
      </div>
      <div className="cities">
        <div className="cities__places-container container">
          <section className="cities__places places">
            <h2 className="visually-hidden">Places</h2>
            <b className="places__found">{cityOffers.length} places to stay in {selectedCity.name}</b>
            <PlacesSortForm />
            <PlacesList
              type={PlacesListType.Main}
              offers={cityOffers}
              onListCardHover={handleListCardHover}
            />
          </section>
          <div className="cities__right-section">
            <Map
              city={selectedCity}
              offers={cityOffers}
              selectedOfferId={selectedOfferId}
              className="cities__map map"
            />
          </div>
        </div>
      </div>
    </main>
  );
}

export default MainPage;
