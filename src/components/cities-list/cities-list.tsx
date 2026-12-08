import { City } from '../../types/offer';

type CitiesListProps = {
  cities: readonly City[];
}

export default function CitiesList({cities}: CitiesListProps): JSX.Element {
  return (
    <ul className="locations__list tabs__list">
      {
        cities.map((city) => (
          <li className="locations__item" key={city.name}>
            <a className="locations__item-link tabs__item">
              <span>{city.name}</span>
            </a>
          </li>
        ))
      }
    </ul>
  );
}
