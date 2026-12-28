import { useEffect, useRef, useState } from 'react';
import { ImageData } from '../../data/ImageData';
import classes from './Gallery.module.css';

const COUNT = ImageData.length;

// Mobile gallery: one image at a time, swipeable.
const Slider = () => {
  const [index, setIndex] = useState(0);
  const touchStart = useRef(null);
  const go = (delta) => setIndex((i) => (i + delta + COUNT) % COUNT);

  useEffect(() => {
    const timer = setTimeout(() => setIndex((i) => (i + 1) % COUNT), 5000);
    return () => clearTimeout(timer);
  }, [index]);

  const onTouchEnd = (e) => {
    const dx = e.changedTouches[0].clientX - touchStart.current;
    if (Math.abs(dx) > 40) go(dx < 0 ? 1 : -1);
  };

  return (
    <div title="Karbel Çelik Galerisi" id="karbel_çelik_galerisi_mobil">
      <div
        className={classes.viewport}
        onTouchStart={(e) => (touchStart.current = e.touches[0].clientX)}
        onTouchEnd={onTouchEnd}
      >
        <div className={classes.track} style={{ transform: `translateX(-${index * 100}%)` }}>
          {ImageData.map((image) => (
            <img key={image} className={classes.slide} src={`/assets/${image}`} alt="" />
          ))}
        </div>
        <button type="button" className={`${classes.arrow} ${classes.prev}`} aria-label="Geri" onClick={() => go(-1)}>
          <i className="fa fa-chevron-left" />
        </button>
        <button type="button" className={`${classes.arrow} ${classes.next}`} aria-label="İleri" onClick={() => go(1)}>
          <i className="fa fa-chevron-right" />
        </button>
      </div>
      <div className={classes.dots}>
        {ImageData.map((image, i) => (
          <button
            type="button"
            key={image}
            className={`${classes.dot} ${i === index ? classes.dot_active : ''}`}
            aria-label={`Görsel ${i + 1}`}
            onClick={() => setIndex(i)}
          />
        ))}
      </div>
    </div>
  );
};

export default Slider;
