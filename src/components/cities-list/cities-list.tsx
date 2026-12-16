import { memo } from 'react';
import { City } from '../../types/offer';

type CitiesListProps = {
  cities: readonly City[];
  selectedCity?: City;
  onCityClick: (city: City) => void;
}

const CitiesList = memo(({cities, selectedCity, onCityClick}: CitiesListProps): JSX.Element => (
  <>
    <h1 className="visually-hidden">Cities</h1>
    <div className="tabs">
      <section className="locations container">
        <ul className="locations__list tabs__list">
          {
            cities.map((city) => (
              <li className="locations__item" key={city.name}>
                <a
                  className={`locations__item-link tabs__item${selectedCity && selectedCity.name === city.name ? ' tabs__item--active' : ''}`}
                  onClick={
                    (evt) => {
                      evt.preventDefault();
                      onCityClick(city);
                    }
                  }
                >
                  <span>{city.name}</span>
                </a>
              </li>
            ))
          }
        </ul>
      </section>
    </div>
  </>
));

CitiesList.displayName = 'CitiesList';

export default CitiesList;
