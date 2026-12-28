import Reveal from '../Reveal/Reveal';
import classes from './Contact.module.css';

const Contact=()=>{
    return <Reveal className={classes.contact_container}> 
        <div className={classes.contact_info_container}>
        <h3 title="İletişim" id="iletişim" className={classes.heading}> İletişim </h3>
        {/* <p title="Telefon Numarası" id="telefon_numarası" className={classes.title} > Telefon Numarası : <span className={classes.info} > 0232 435 50 51 </span> </p>  */}
        <p title="GSM" id ="gsm" className={classes.title}> Telefon Numarası :  <a className={classes.info} href="tel:+905529308612">0552 930 86 12</a> </p>
        <p title="E-Posta" id="E-Posta" className={classes.title} > E-Posta : <a className={classes.info} href="mailto:karbelcelik@gmail.com">karbelcelik@gmail.com</a>  </p> 
        {/* <p title="Adres" id="Adres" className={classes.title} > Adres :  <span className={classes.info} > 7232/9 Sokak Aykop Sitesi No/40 Pınarbaşı Bornova İzmir</span> </p>  */}
        </div>
        <div title="Harita" id="Harita" className={classes.map}>
            <iframe
              title="Adres"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3125.940063879811!2d27.25103351533629!3d38.419749979647136!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x836a340292ba75bb!2zMzjCsDI1JzExLjEiTiAyN8KwMTUnMTEuNiJF!5e0!3m2!1str!2s!4v1637328327452!5m2!1str!2s"
              allowFullScreen
              loading="lazy"
            />
            <a
              className={classes.link_button}
              href="https://www.google.com/maps/place/38%C2%B025'11.1%22N+27%C2%B015'11.6%22E/@38.4197503,27.2510298,17z/data=!3m1!4b1!4m5!3m4!1s0x0:0x6032e4366f4de356!8m2!3d38.4197503!4d27.2532185?hl=tr"
              target="_blank"
              rel="noopener noreferrer"
            >
              Konum
            </a>
          </div>
        </Reveal>
}

export default  Contact;