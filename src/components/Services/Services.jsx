import Reveal from '../Reveal/Reveal';
import classes from './Services.module.css';
import {ServiceData} from '../../data/ServiceData';
import Accordion from './Accordion';

const Services = () => {
  return (
    <Reveal className={classes.services_container}>
      <h3
        title='Hizmetlerimiz Ana Başlığı'
        id='hizmetlerimiz_ana_başlığı'
        className={classes.heading}
      >
        {' '}
        Hizmetlerimiz{' '}
      </h3>
      <div className={classes.icon_container}>
        {' '}
        <i className={'fas fa-wrench fa-3x ' + classes.icon}></i>{' '}
      </div>
      <hr />
      <p className={classes.info}>
        {' '}
        Karbel Çelik, sandviç panel, çatı çelik konstrüksiyonları, makina
        imalatı, platform imalatı, helezon, sarsak elek, konveyör imalatı gibi
        daha bir çok hizmet vermektedir.{' '}
      </p>
      {ServiceData.map((i) => (
        <Accordion key={i.key} title={i.title} images={i.images} />
      ))}
    </Reveal>
  );
};
export default Services;
