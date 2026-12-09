import { Navigate } from 'react-router-dom';
import { AuthorizationStatus, AppRoute } from '../../const';

type PublicRouteProps = {
  children: JSX.Element;
  authorizationStatus: AuthorizationStatus;
}

export default function PublicRoute({children, authorizationStatus}: PublicRouteProps): JSX.Element {
  return(
    authorizationStatus === AuthorizationStatus.NoAuth
      ? children
      : <Navigate to={AppRoute.Root} />
  );
}

