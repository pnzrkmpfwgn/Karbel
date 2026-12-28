import Header from './Header/Header';
import Footer from './Footer/Footer';

const Layout = ({ mobile, children }) => (
  <>
    <Header mobile={mobile} />
    <main title="Main" id="main">
      {children}
    </main>
    <Footer />
  </>
);

export default Layout;
