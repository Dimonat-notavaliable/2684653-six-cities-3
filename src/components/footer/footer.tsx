import { memo } from 'react';
import Logo from '../logo/logo';

const Footer = memo((): JSX.Element => (
  <footer className="footer container">
    <Logo position='footer' />
  </footer>
));

Footer.displayName = 'Footer';

export default Footer;
