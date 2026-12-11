import { useEffect, useState } from 'react';
import { Comment } from '../types/comment';
import { api } from '../store';
import { APIRoute } from '../const';

type CommentsResult = {
  comments: Comment[];
  isLoading: boolean;
}

function useComments(offerId: string | undefined): CommentsResult {
  const [comments, setComments] = useState<Comment[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  // Comments loading
  useEffect(() => {
    if (offerId) {
      let requestCancelled = false;

      setIsLoading(true);

      api.get<Comment[]>(`${APIRoute.Comments}/${offerId}`)
        .then(({data}) => {
          if (!requestCancelled) {
            setComments(data);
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

  return {comments, isLoading};
}

export default useComments;
