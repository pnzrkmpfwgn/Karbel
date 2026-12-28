import { useEffect, useRef, useState } from 'react';
import classes from './Reveal.module.css';

// Fades a section in the first time it scrolls into view.
const Reveal = ({ className = '', children }) => {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { rootMargin: '0px 0px -80px 0px' }
    );
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} className={`${classes.reveal} ${visible ? classes.visible : ''} ${className}`}>
      {children}
    </div>
  );
};

export default Reveal;
