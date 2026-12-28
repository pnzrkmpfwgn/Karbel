import Menu from '../Menu/Menu';
import Nav from '../Nav/Nav';

const Header = ({ mobile }) => (
  <header title="Başlık" id="başlık">
    {mobile ? <Menu /> : <Nav />}
  </header>
);

export default Header;
