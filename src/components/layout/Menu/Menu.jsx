import { useEffect, useRef, useState } from 'react';
import classes from './Menu.module.css';
import { navLinks } from '../../../data/navLinks';
import { socialLinks } from '../../../data/socialLinks';

const Menu = () => {
  const [open, setOpen] = useState(false);
  const node = useRef(null);

  // Close on a tap outside the menu or on Escape
  useEffect(() => {
    if (!open) return;
    const onPointer = (e) => !node.current.contains(e.target) && setOpen(false);
    const onKey = (e) => e.key === 'Escape' && setOpen(false);
    document.addEventListener('pointerdown', onPointer);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('pointerdown', onPointer);
      document.removeEventListener('keydown', onKey);
    };
  }, [open]);

  return (
    <div ref={node} className={classes.bar}>
      <button
        type="button"
        className={`${classes.burger} ${open ? classes.burger_open : ''}`}
        aria-label="Menü"
        aria-expanded={open}
        onClick={() => setOpen(!open)}
      >
        <span />
        <span />
        <span />
      </button>
      <img className={classes.logo} title="Karbel Çelik" id="logo" src="/assets/Logo.png" alt="Karbel Çelik" />
      <nav className={`${classes.menu} ${open ? classes.menu_open : ''}`}>
        {navLinks.map((name) => (
          <a key={name} className={classes.link} href={`#${name}`} onClick={() => setOpen(false)}>
            {name}
          </a>
        ))}
        <div className={classes.social}>
          {socialLinks.map(({ name, icon, url }) => (
            <a key={name} href={url} title={name} aria-label={name} target="_blank" rel="noopener noreferrer">
              <i className={`fab ${icon} fa-2x`} />
            </a>
          ))}
        </div>
      </nav>
    </div>
  );
};

export default Menu;
