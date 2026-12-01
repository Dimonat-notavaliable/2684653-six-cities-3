import { NavLink } from 'react-router-dom';
import { AppRoute } from '../../const';

function NotFoundPage(): JSX.Element {
  return (
    <main className="page__main page__main--favorites page__main--favorites-empty">
      <div className="page__favorites-container container">
        <section className="favorites favorites--empty">
          <h1 className="visually-hidden">Favorites (empty)</h1>
          <div className="favorites__status-wrapper">
            <b className="favorites__status">404</b>
            <p className="favorites__status-description">Oops! This Page Not Found.</p>
            <NavLink to={AppRoute.Root}>Return to main page</NavLink>
          </div>
        </section>
      </div>
    </main>
  );
}

export default NotFoundPage;
