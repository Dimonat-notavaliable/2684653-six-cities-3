import {NavLink} from 'react-router-dom';
import { ImageSize } from '../../types/common';

const LogoSize: Record<string, ImageSize> = {
  Header: {
    Width: 81,
    Height: 41
  },
  Footer: {
    Width: 64,
    Height: 33
  }
};

type LogoProps = {
  position: 'footer' | 'header';
}

function Logo({position}: LogoProps) {
  const logoSizes = position === 'footer' ? LogoSize.Footer : LogoSize.Header;

  return (
    <NavLink
      to="/"
      className={
        ({isActive}) => isActive ? `${position}__logo-link ${position}__logo-link--active` : `${position}__logo-link`
      }
    >
      <img
        className={`${position}__logo`}
        src="img/logo.svg"
        alt="6 cities logo"
        width={logoSizes.Width} height={logoSizes.Height}
      />
    </NavLink>
  );
}

export default Logo;
