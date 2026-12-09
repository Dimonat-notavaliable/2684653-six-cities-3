import { Navigate } from 'react-router-dom';
import { AuthorizationStatus, AppRoute } from '../../const';
import { selectAuthorizationStatus } from '../../store/selectors';
import { useAppSelector } from '../../hooks';

type PublicRouteProps = {
  children: JSX.Element;
}

export default function PublicRoute({children}: PublicRouteProps): JSX.Element {
  const authStatus = useAppSelector(selectAuthorizationStatus);

  return(
    authStatus !== AuthorizationStatus.Auth
      ? children
      : <Navigate to={AppRoute.Root} />
  );
}

