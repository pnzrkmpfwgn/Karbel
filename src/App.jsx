import { useEffect } from 'react';
import Landing from './components/Landing/Landing';
import Layout from './components/layout/Layout';
import Deck from './components/Gallery/Deck';
import Slider from './components/Gallery/Slider';
import About from './components/About/About';
import Services from './components/Services/Services';
import References from './components/References/References';
import WhyUs from './components/WhyUs/WhyUs';
import Suppliers from './components/Suppliers/Suppliers';
import Contact from './components/Contact/Contact';
import useMediaQuery from './hooks/useMediaQuery';

const sections = [
  ['Hakkımızda', About],
  ['Neden Karbel?', WhyUs],
  ['Hizmetlerimiz', Services],
  ['Referanslarımız', References],
  ['Tedarikçilerimiz', Suppliers],
  ['İletişim', Contact],
];

const App = () => {
  const mobile = useMediaQuery('(max-width: 768px)');

  // The sections do not exist yet when the browser first looks for a #link, so jump there now
  useEffect(() => {
    const id = decodeURIComponent(window.location.hash.slice(1));
    if (id) document.getElementById(id)?.scrollIntoView();
  }, []);

  return (
    <Layout mobile={mobile}>
      <Landing />
      <div>
        <hr />
        {mobile ? <Slider /> : <Deck />}
        <hr />
      </div>
      {sections.map(([id, Section]) => (
        <div key={id} title={id} id={id}>
          <Section />
        </div>
      ))}
    </Layout>
  );
};

export default App;
