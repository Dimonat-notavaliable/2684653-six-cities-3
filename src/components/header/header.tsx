import { NavLink } from 'react-router-dom';
import Logo from '../logo/logo';
import { AppRoute, AuthorizationStatus } from '../../const';
import { useActionCreators, useAppSelector } from '../../hooks';
import { favoriteSelectors, userSelectors } from '../../store/selectors';
import { userActions } from '../../store/slices/user';
import { memo } from 'react';

type HeaderProps = {
  shouldRenderUser: boolean;
}

const Header = memo(({shouldRenderUser}: HeaderProps): JSX.Element => {
  const authorizationStatus = useAppSelector(userSelectors.selectAuthorizationStatus);
  const currentUser = useAppSelector(userSelectors.selectUser);
  const favoritesCount = useAppSelector(favoriteSelectors.selectFavoritesCount);

  const {logoutAction} = useActionCreators(userActions);

  const handleSignOutClick: React.MouseEventHandler<HTMLAnchorElement> = (evt) => {
    evt.preventDefault();
    logoutAction();
  };

  return (
    <header className="header">
      <div className="container">
        <div className="header__wrapper">
          <div className="header__left">
            <Logo position='header' />
          </div>
          {
            shouldRenderUser && (
              <nav className="header__nav">
                <ul className="header__nav-list">
                  {
                    (authorizationStatus === AuthorizationStatus.Auth && currentUser) && (
                      <>
                        <li className="header__nav-item user">
                          <NavLink className="header__nav-link header__nav-link--profile" to={AppRoute.Favorites}>
                            <div className="header__avatar-wrapper user__avatar-wrapper">
                              <img className="user__avatar" src={currentUser.avatarUrl} alt="User Avatar" />
                            </div>
                            <span className="header__user-name user__name">{currentUser.email}</span>
                            <span className="header__favorite-count">{favoritesCount}</span>
                          </NavLink>
                        </li>
                        <li className="header__nav-item">
                          <a
                            className="header__nav-link"
                            href=""
                            onClick={handleSignOutClick}
                          >
                            <span className="header__signout">Sign out</span>
                          </a>
                        </li>
                      </>
                    )
                  }
                  {
                    authorizationStatus === AuthorizationStatus.NoAuth && (
                      <li className="header__nav-item user">
                        <NavLink
                          className="header__nav-link header__nav-link--profile"
                          to={AppRoute.Login}
                        >
                          <div className="header__avatar-wrapper user__avatar-wrapper">
                          </div>
                          <span className="header__login">Sign in</span>
                        </NavLink>
                      </li>
                    )
                  }
                </ul>
              </nav>
            )
          }
        </div>
      </div>
    </header>
  );
});

Header.displayName = 'Header';

export default Header;
