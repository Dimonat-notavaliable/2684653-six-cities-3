import {BrowserRouter, Route, Routes} from 'react-router-dom';
import { AppRoute } from '../../const';
import MainPage from '../../pages/main-page';
import Layout from '../layout';
import LoginPage from '../../pages/login-page';
import FavoritesPage from '../../pages/favorites-page';
import OfferPage from '../../pages/offer-page';
import NotFoundPage from '../../pages/not-found-page';
import PrivateRoute from '../private-route';
import PublicRoute from '../public-route';
import { Comment } from '../../types/comment';
import { useAppSelector } from '../../hooks';
import { selectIsOffersLoading } from '../../store/selectors';

type AppProps = {
  comments: Comment[];
}

function App({comments}: AppProps): JSX.Element {
  const isOffersLoading = useAppSelector(selectIsOffersLoading);

  if (isOffersLoading) {
    return (
      <div>Loading...</div>
    );
  }

  return (
    <BrowserRouter>
      <Routes>
        <Route
          path={AppRoute.Root}
          element={<Layout/>}
        >
          <Route
            index
            element={<MainPage />}
          />
          <Route
            path={AppRoute.Login}
            element={
              <PublicRoute>
                <LoginPage/>
              </PublicRoute>
            }
          />
          <Route
            path={AppRoute.Favorites}
            element={
              <PrivateRoute>
                <FavoritesPage />
              </PrivateRoute>
            }
          />
          <Route
            path={AppRoute.Offer}
            element={<OfferPage comments={comments}/>}
          />
          <Route
            path='*'
            element={<NotFoundPage/>}
          />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
