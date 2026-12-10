import {Route, Routes} from 'react-router-dom';
import { AppRoute, AuthorizationStatus } from '../../const';
import MainPage from '../../pages/main-page';
import Layout from '../layout';
import LoginPage from '../../pages/login-page';
import LoadingPage from '../../pages/loading-page';
import FavoritesPage from '../../pages/favorites-page';
import OfferPage from '../../pages/offer-page';
import NotFoundPage from '../../pages/not-found-page';
import PrivateRoute from '../private-route';
import PublicRoute from '../public-route';
import HistoryRouter from '../history-router';
import { Comment } from '../../types/comment';
import { useAppSelector } from '../../hooks';
import { userSelectors, mainSelectors } from '../../store/selectors';
import browserHistory from '../../browser-history';

type AppProps = {
  comments: Comment[];
}

function App({comments}: AppProps): JSX.Element {
  const isOffersLoading = useAppSelector(mainSelectors.selectIsOffersLoading);
  const authStatus = useAppSelector(userSelectors.selectAuthorizationStatus);

  if (isOffersLoading || authStatus === AuthorizationStatus.Unknown) {
    return (
      <LoadingPage />
    );
  }

  return (
    <HistoryRouter history={browserHistory}>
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
              <PublicRoute authorizationStatus={authStatus}>
                <LoginPage/>
              </PublicRoute>
            }
          />
          <Route
            path={AppRoute.Favorites}
            element={
              <PrivateRoute authorizationStatus={authStatus}>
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
    </HistoryRouter>
  );
}

export default App;
