import { Location, Navigate, useLocation } from 'react-router-dom';
import { AppRoute } from '../../const';
import { useAppSelector } from '../../hooks';
import { userSelectors } from '../../store/selectors';

type PrivateRouteProps = {
  children: JSX.Element;
  onlyUnAuth?: boolean;
}

type FromState = {
  from?: Location;
}

export default function PrivateRoute({children, onlyUnAuth}: PrivateRouteProps): JSX.Element {
  const location: Location<FromState> = useLocation() as Location<FromState>;
  const user = useAppSelector(userSelectors.selectUser);

  if (onlyUnAuth && user) {
    const from = location.state?.from || { pathname: AppRoute.Root };
    return <Navigate to={from}/>;
  }

  if (!onlyUnAuth && !user) {
    return <Navigate state={{from: location}} to={AppRoute.Login}/>;
  }

  return children;
}
