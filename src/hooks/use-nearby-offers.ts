import { useEffect, useState } from 'react';
import { Offer } from '../types/offer';
import { api } from '../store';
import { APIRoute } from '../const';

type NearbyOffersResult = {
  similarOffers: Offer[];
  isLoading: boolean;
};

function useNearbyOffers(offerId: string | undefined): NearbyOffersResult {
  const [similarOffers, setSimilarOffers] = useState<Offer[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(false);

  // Similar offers loading
  useEffect(() => {
    if (offerId) {
      let requestCancelled = false;
      setIsLoading(true);

      api.get<Offer[]>(`${APIRoute.Offers}/${offerId}/nearby`)
        .then(({data}) => {
          if (!requestCancelled) {
            setSimilarOffers(data);
          }
        })
        .finally(() => {
          if (!requestCancelled) {
            setIsLoading(false);
          }
        });

      return () => {
        requestCancelled = true;
      };
    }
  }, [offerId]);

  return {similarOffers, isLoading};
}

export default useNearbyOffers;
