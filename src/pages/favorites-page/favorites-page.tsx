import { Cities } from '../../const';
import CityFavorites from '../../components/city-favorites';
import { City, Offer } from '../../types/offer';
import { useAppSelector } from '../../hooks';
import { mainSelectors } from '../../store/selectors';

const getCityFavorites = (city: City, favorites: Offer[]) => favorites.filter((offer) => offer.city.name === city.name);

function FavoritesPage(): JSX.Element {
  const favorites = useAppSelector(mainSelectors.selectOffers).filter(({isFavorite}) => isFavorite);

  const favoriteGroups = (
    Cities
      .map((city) => ({
        city,
        offers: getCityFavorites(city, favorites)
      }))
      .filter(({ offers }) => offers.length > 0)
  );

  return (
    <main className="page__main page__main--favorites">
      <div className="page__favorites-container container">
        <section className="favorites">
          <h1 className="favorites__title">Saved listing</h1>
          <ul className="favorites__list">
            {
              favoriteGroups.map(({city, offers}) => (
                <CityFavorites
                  key={city.name}
                  city={city.name}
                  offers={offers}
                />
              ))
            }
          </ul>
        </section>
      </div>
    </main>
  );
}

export default FavoritesPage;
