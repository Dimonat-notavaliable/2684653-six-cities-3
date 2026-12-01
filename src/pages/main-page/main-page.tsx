import PlaceCard from '../../components/place-card/place-card';
import { Locations } from '../../const';
import { Comment } from '../../types/comment';
import { Offer } from '../../types/offer';

type MainPageProps = {
  placesFound: number;
  offers: Offer[];
  comments: Comment[];
}

function MainPage({placesFound, offers, comments} : MainPageProps): JSX.Element {
  return (
    <main className="page__main page__main--index">
      <h1 className="visually-hidden">Cities</h1>
      <div className="tabs">
        <section className="locations container">
          <ul className="locations__list tabs__list">
            {
              Locations.map((location: string) => (
                <li className="locations__item" key={location}>
                  <a className="locations__item-link tabs__item" href="#">
                    <span>{location}</span>
                  </a>
                </li>
              ))
            }
          </ul>
        </section>
      </div>
      <div className="cities">
        <div className="cities__places-container container">
          <section className="cities__places places">
            <h2 className="visually-hidden">Places</h2>
            <b className="places__found">{placesFound} places to stay in Amsterdam</b>
            <form className="places__sorting" action="#" method="get">
              <span className="places__sorting-caption">Sort by</span>
              <span className="places__sorting-type" tabIndex={0}>
                Popular
                <svg className="places__sorting-arrow" width="7" height="4">
                  <use xlinkHref="#icon-arrow-select"></use>
                </svg>
              </span>
              <ul className="places__options places__options--custom places__options--opened">
                {
                  [
                    'Popular', 'Price: low to high', 'Price: high to low', 'Top rated first'
                  ].map(
                    (option: string, idx: number) => (
                      <li
                        className={`places__option ${idx === 0 ? 'places__option--active' : ''}`}
                        tabIndex={0}
                        key={option.replaceAll(' ', '_')}
                      >
                        {option}
                      </li>
                    )
                  )
                }
              </ul>
            </form>
            <div className="cities__places-list places__list tabs__content">
              {
                offers.map(
                  (offer) => <PlaceCard key={offer.id} offer={offer} />
                )
              }
            </div>
          </section>
          <div className="cities__right-section">
            <section className="cities__map map"></section>
          </div>
        </div>
      </div>
    </main>
  );
}

export default MainPage;
