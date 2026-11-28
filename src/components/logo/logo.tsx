import {Link} from 'react-router-dom';

const LogoSize = {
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
    <Link className={`${position}__logo-link`} to="/">
      <img
        className={`${position}__logo`}
        src="img/logo.svg"
        alt="6 cities logo"
        width={logoSizes.Width} height={logoSizes.Height}
      />
    </Link>
  );
}

export default Logo;
