import OfferCard from '../../components/offer-card';
import PlacesList from '../../components/places-list';
import Map from '../../components/map';
import { PlacesListType, RequestStatus } from '../../const';
import { useParams } from 'react-router-dom';
import { useActionCreators, useAppSelector } from '../../hooks';
import { offerSelectors } from '../../store/selectors';
import { useEffect } from 'react';
import LoadingPage from '../loading-page';
import { offerActions } from '../../store/slices/offer';
import { reviewActions } from '../../store/slices/review';
import NotFoundPage from '../not-found-page';

function OfferPage(): JSX.Element {
  const {id: offerId} = useParams();

  const offer = useAppSelector(offerSelectors.selectOffer);
  const status = useAppSelector(offerSelectors.selectStatus);
  const nearbyOffers = useAppSelector(offerSelectors.selectNearbyOffers);

  const {fetchNearbyAction, fetchOfferAction} = useActionCreators(offerActions);
  const {fetchReviewsAction} = useActionCreators(reviewActions);

  useEffect(() => {
    if (offerId) {
      Promise.all([fetchOfferAction(offerId), fetchNearbyAction(offerId), fetchReviewsAction(offerId)]);
    }
  }, [offerId, fetchNearbyAction, fetchOfferAction, fetchReviewsAction]);


  if (status === RequestStatus.Loading || status === RequestStatus.Idle) {
    return <LoadingPage />;
  }

  if (status === RequestStatus.Failed || offer === null) {
    return <NotFoundPage/>;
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
        <OfferCard offer={offer} />
        <Map
          city={offer.city}
          offers={nearbyOffers}
          className="offer__map map"
        />
      </section>
      <div className="container">
        <section className="near-places places">
          <h2 className="near-places__title">Other places in the neighbourhood</h2>
          <PlacesList
            type={PlacesListType.Offer}
            offers={nearbyOffers}
          />
        </section>
      </div>
    </main>
  );
}

export default OfferPage;
