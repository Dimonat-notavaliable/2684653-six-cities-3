import PlaceCard from '../../components/place-card';
import OfferCard from '../../components/offer-card';
import Map from '../../components/map';
import { Offer } from '../../types/offer';
import { Comment } from '../../types/comment';
import { PlaceCardType } from '../../const';
import { Navigate, useParams } from 'react-router-dom';

type OfferPageProps = {
  offers: Offer[];
  comments: Comment[];
};

function OfferPage({offers, comments}: OfferPageProps): JSX.Element {
  const {id: offerId} = useParams();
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
          <div className="near-places__list places__list">
            {
              similarOffers.map((value) => (
                <PlaceCard
                  key={value.id}
                  offer={value}
                  type={PlaceCardType.Offer}
                />
              ))
            }
          </div>
        </section>
      </div>
    </main>
  );
}

export default OfferPage;
