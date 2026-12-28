import classes from './Nav.module.css';
import { navLinks } from '../../../data/navLinks';
import { socialLinks } from '../../../data/socialLinks';

const Nav = () => (
  <nav className={classes.Nav}>
    <img title="Karbel Çelik" id="logo" src="/assets/Logo.png" alt="Karbel Çelik" className={classes.logo} />
    <ul className={classes.links_container}>
      {navLinks.map((name) => (
        <li key={name}>
          <a className={classes.link} href={`#${name}`}>
            {name}
          </a>
        </li>
      ))}
    </ul>
    <div className={classes.social_icons}>
      {socialLinks.map(({ name, icon, url }) => (
        <a key={name} href={url} title={name} aria-label={name} target="_blank" rel="noopener noreferrer">
          <i className={`fab ${icon} fa-lg ${classes.icon} ${classes[name]}`} />
        </a>
      ))}
    </div>
  </nav>
);

export default Nav;
