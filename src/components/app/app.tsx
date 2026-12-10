import {Route, Routes} from 'react-router-dom';
import { AppRoute, AuthorizationStatus, RequestStatus } from '../../const';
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
import { useAppSelector } from '../../hooks';
import { userSelectors, mainSelectors } from '../../store/selectors';
import browserHistory from '../../browser-history';

function App(): JSX.Element {
  const offersStatus = useAppSelector(mainSelectors.selectStatus);
  const authStatus = useAppSelector(userSelectors.selectAuthorizationStatus);

  if (offersStatus === RequestStatus.Loading || authStatus === AuthorizationStatus.Unknown) {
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
            element={<OfferPage/>}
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
