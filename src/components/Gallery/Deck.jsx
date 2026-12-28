import { useEffect, useState } from 'react';
import { ImageData } from '../../data/ImageData';
import classes from './Gallery.module.css';

const COUNT = ImageData.length;
const HALF = Math.floor(COUNT / 2);
const SPACING = 200;

// Desktop gallery: a fan of cards that rotates one step at a time.
const Deck = () => {
  const [step, setStep] = useState(0);

  // Restarts after every change, so a click never gets followed by an instant auto-advance
  useEffect(() => {
    const timer = setTimeout(() => setStep((s) => s + 1), 6000);
    return () => clearTimeout(timer);
  }, [step]);

  return (
    <div title="Karbel Çelik Galerisi" id="karbel_çelik_galerisi">
      <div className={classes.deck}>
        {ImageData.map((image, i) => {
          // Distance from the centre card, from -HALF to COUNT - HALF - 1
          const offset = ((((i - step + HALF) % COUNT) + COUNT) % COUNT) - HALF;
          const distance = Math.abs(offset);
          return (
            <img
              key={image}
              className={classes.card}
              src={`/assets/${image}`}
              alt=""
              style={{
                transform: `translate(-50%, -50%) translateX(${offset * SPACING}px) scale(${0.9 ** distance})`,
                zIndex: COUNT - distance,
                // The outermost cards are hidden so the wrap-around is never seen
                opacity: distance >= HALF - 1 ? 0 : 1,
              }}
            />
          );
        })}
      </div>
      <div className={classes.button_container}>
        <button type="button" className={classes.button} aria-label="Geri" onClick={() => setStep((s) => s - 1)}>
          <i className="fa fa-chevron-left" />
        </button>
        <button type="button" className={classes.button} aria-label="İleri" onClick={() => setStep((s) => s + 1)}>
          <i className="fa fa-chevron-right" />
        </button>
      </div>
    </div>
  );
};

export default Deck;
