import OfferCard from '../../components/offer-card';
import PlacesList from '../../components/places-list';
import Map from '../../components/map';
import { Comment } from '../../types/comment';
import { PlacesListType } from '../../const';
import { Navigate, useParams } from 'react-router-dom';
import { useAppSelector } from '../../hooks';
import { mainSelectors } from '../../store/selectors';

type OfferPageProps = {
  comments: Comment[];
};

function OfferPage({comments}: OfferPageProps): JSX.Element {
  const {id: offerId} = useParams();

  const offers = useAppSelector(mainSelectors.selectOffers);
  const offer = offers.find((value) => value.id === offerId);

  const similarOffers = offers.filter((value) => value.id !== offerId);

  if (offer === undefined) {
    return <Navigate to='/'></Navigate>;
  }

  return (
    <main className="page__main page__main--offer">
      <section className="offer">
        <div className="offer__gallery-container container">
          <div className="offer__gallery">
            {
              offer.images.map((imageSrc: string) => (
                <div className="offer__image-wrapper" key={imageSrc}>
                  <img className="offer__image" src={imageSrc} alt="Photo studio" />
                </div>
              ))
            }
          </div>
        </div>
        <OfferCard offer={offer} comments={comments} />
        <Map
          city={offer.city}
          offers={similarOffers}
          className="offer__map map"
        />
      </section>
      <div className="container">
        <section className="near-places places">
          <h2 className="near-places__title">Other places in the neighbourhood</h2>
          <PlacesList
            type={PlacesListType.Offer}
            offers={similarOffers}
          />
        </section>
      </div>
    </main>
  );
}

export default OfferPage;
