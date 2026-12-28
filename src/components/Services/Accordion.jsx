import { useId, useState } from 'react';
import classes from './Services.module.css';

const Accordion = ({ title, images }) => {
  const [open, setOpen] = useState(false);
  // Photos are only downloaded once a section has been opened
  const [opened, setOpened] = useState(false);
  const id = useId();

  const toggle = () => {
    setOpen(!open);
    setOpened(true);
  };

  return (
    <div>
      <button
        type="button"
        className={`${classes.accordion} ${open ? classes.active : ''}`}
        aria-expanded={open}
        aria-controls={id}
        onClick={toggle}
      >
        <span className={classes.accordion_title}>{title}</span>
        <i className={`fas fa-chevron-right ${classes.accordion_icon} ${open ? classes.rotate : ''}`} />
      </button>
      <div id={id} className={`${classes.accordion_panel} ${open ? classes.open : ''}`}>
        <div className={classes.accordion_clip}>
          {opened && (
            <div className={classes.accordion_content}>
              {images.map((src) => (
                <a key={src} href={src} target="_blank" rel="noopener noreferrer">
                  <img className={classes.content} src={src} alt={title} />
                </a>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Accordion;
