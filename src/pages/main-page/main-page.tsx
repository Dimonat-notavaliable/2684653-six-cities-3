import PlacesList from '../../components/places-list';
import CitiesList from '../../components/cities-list';
import Map from '../../components/map';
import PlacesSortForm from '../../components/places-sort-form';
import PlacesEmpty from '../../components/places-empty';
import { Cities, PlacesListType, SortType } from '../../const';
import { City } from '../../types/offer';
import { useCallback, useMemo, useState } from 'react';
import { useActionCreators, useAppSelector } from '../../hooks';
import { mainActions } from '../../store/slices/main';
import { getCityOffers, offerSort } from '../../utils/offer';
import { mainSelectors } from '../../store/selectors';

function MainPage(): JSX.Element {
  const [selectedOfferId, setSelectedOfferId] = useState<string | undefined>(undefined);
  const [selectedSortOption, setSelectedSortOption] = useState<SortType>(SortType.Default);

  const {changeCity} = useActionCreators(mainActions);

  const offers = useAppSelector(mainSelectors.selectOffers);
  const selectedCity = useAppSelector(mainSelectors.selectCity);
  const cityOffers = useMemo(
    () => getCityOffers(selectedCity, offers),
    [selectedCity, offers]
  );

  if (offerSort[selectedSortOption]) {
    cityOffers.sort(offerSort[selectedSortOption]);
  }

  const handleListCardHover = useCallback((offerId?: string) => {
    setSelectedOfferId(offerId);
  }, []);

  const handleCityClick = useCallback((city: City) => {
    changeCity(city);
  }, [changeCity]);

  const handleSortOptionClick = useCallback((sortOption: SortType) => {
    setSelectedSortOption(sortOption);
  }, [setSelectedSortOption]);

  return (
    <main className="page__main page__main--index">
      <CitiesList cities={Cities} selectedCity={selectedCity} onCityClick={handleCityClick} />
      <div className="cities">
        {
          cityOffers.length === 0 && <PlacesEmpty city={selectedCity}/>
        }
        {
          cityOffers.length > 0 && (
            <div className="cities__places-container container">
              <section className="cities__places places">
                <h2 className="visually-hidden">Places</h2>
                <b className="places__found">{cityOffers.length} place{cityOffers.length > 1 && 's'} to stay in {selectedCity.name}</b>
                <PlacesSortForm
                  selectedOption={selectedSortOption}
                  handleSortOptionClick={handleSortOptionClick}
                />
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
          )
        }
      </div>
    </main>
  );
}

export default MainPage;
