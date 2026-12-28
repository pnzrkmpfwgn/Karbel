import Reveal from '../Reveal/Reveal';
import classes from './References.module.css';
const References = () => {
  return (
    <Reveal className={classes.references_container}>
      <h3
        title='Referanslarımız'
        id='referanslarımız_başlığı'
        className={classes.heading}
      >
        {' '}
        Referanslarımız{' '}
      </h3>
      <div className={classes.icon_container}>
        {' '}
        <i className={'far fa-handshake fa-3x ' + classes.icon}></i>{' '}
      </div>
      <hr />
      <div className={classes.image_container}>
        {' '}
        <img
          title='Referanslarımız Logoları'
          id='referanslarımız_logoları'
          className={classes.image}
          src={'./assets/references/references.jpg'}
          alt='Referanslarımız'
        />{' '}
      </div>
    </Reveal>
  );
};

export default References;
