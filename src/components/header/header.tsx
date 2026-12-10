import { NavLink, useNavigate } from 'react-router-dom';
import Logo from '../logo/logo';
import { AppRoute, AuthorizationStatus } from '../../const';
import { useAppDispatch, useAppSelector } from '../../hooks';
import { selectAuthorizationStatus, selectCurrentUser } from '../../store/selectors';
import { logoutAction } from '../../store/api-action';

type HeaderProps = {
  shouldRenderUser: boolean;
}

function Header({shouldRenderUser}: HeaderProps): JSX.Element {
  const authorizationStatus = useAppSelector(selectAuthorizationStatus);
  const currentUser = useAppSelector(selectCurrentUser);

  const dispatch = useAppDispatch();
  const navigate = useNavigate();

  const handleSignOutClick: React.MouseEventHandler<HTMLAnchorElement> = (evt) => {
    evt.preventDefault();
    dispatch(logoutAction());
    navigate(AppRoute.Root);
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
                            </div>
                            <span className="header__user-name user__name">{currentUser.email}</span>
                            <span className="header__favorite-count">3</span>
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
}

export default Header;
