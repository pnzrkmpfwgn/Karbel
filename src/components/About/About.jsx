import Reveal from '../Reveal/Reveal';
import classes from './About.module.css';

const About =()=>{
    return <Reveal className={classes.about_container}> 
    <h2 title="Karbel Çelik Hakkında" id="karbel_çelik_hakkında" > Karbel Çelik Hakkında</h2>
        <p> İzmir merkezli Karbel Çelik, çelik konstrüksiyon projelerinde büyük bir deneyime sahip olan firmamız kurulduğu yıldan bu yana, kısa sürede dünyanın prestijli markaları birlikte çalışarak bir çok projeye başarıyla imza atmış ve alanında lider konuma gelmiştir. Firmamız alanındaki diğer kollar olan makina imalatı, taşeronluk hizmetleri ve bakım, onarım inşaat alanlarında da kaliteli hizmet sunmaktadır.</p>
        <p> Alanında bulunduğu projeler arasında firmamız: otel inşaatları, sanayi tesisleri, köprüler, gökdelenler, fabrikalar gibi değişik mekanların çelik konstrüksiyon hizmetlerini, taşeronluk hizmetlerini, bakım-onarım inşaat hizmetleri ve bunun yanında makina imalatlarını kusursuz ve güvenilir ekip personeli ile birlikte yapmaktadır. Firmamız geçmişte olduğu gibi gelecekte de güvenilir ve kaliteli bir hizmet vermekten mutluluk duymaktadır. </p>
     </Reveal>
}

export default About;