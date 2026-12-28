import Reveal from '../Reveal/Reveal';
import classes from './Suppliers.module.css';
const Suppliers = () =>{
    return <Reveal className={classes.suppliers_container}>
        <h3 title="Tedarikçilerimiz Başlık" id="tedarikçilerimiz_başlık" className={classes.heading}> Tedarikçilerimiz </h3>
        <div className={classes.icon_container} > <i className={"fas fa-truck fa-3x " + classes.icon} ></i> </div>
        <hr/>
        <div title="Tedarikçilerimiz Logoları" id="tedarikçilerimiz_logoları" className={classes.image_container}> <img className={classes.image} src={"./assets/suppliers/suppliers.png"} alt="Tedarikçilerimiz"/> </div>
    </Reveal>
}

export default Suppliers