import { Locations } from '../../const';
import CityFavorites from '../../components/city-favorites';
import { Offer } from '../../types/offer';

type FavoritesPageProps = {
  favorites: Offer[];
}

const getLocationFavorites = (location: string, favorites: Offer[]) => favorites.filter((offer) => offer.city.name === location);

function FavoritesPage({favorites}: FavoritesPageProps): JSX.Element {
  const favoriteGroups = (
    Locations
      .map((city) => ({
        city,
        offers: getLocationFavorites(city, favorites)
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
                  key={city}
                  city={city}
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
