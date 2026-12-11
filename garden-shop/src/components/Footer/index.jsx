import s from './Footer.module.css'
import instagram from '../../assets/instagram.svg'
import whatsapp from '../../assets/whatsapp.svg'
import map from '../../assets/map.png'
export default function Footer() {
  return (
    <footer className={'container ' + s.footer}>
      <h2>Contact</h2>
      <div className={s.grid}>
        <div>
          <p>Phone</p>
          <a href="tel:+74993506604">+7 (499) 350-66-04</a>
        </div>
        <div>
          <p>Socials</p>
          <div className={s.socials}>
            <a href="https://www.instagram.com/" aria-label="Instagram">
              <img src={instagram} alt="" />
            </a>
            <a href="https://wa.me/74993506604" aria-label="WhatsApp">
              <img src={whatsapp} alt="" />
            </a>
          </div>
        </div>
        <div>
          <p>Address</p>
          <a href="https://maps.google.com/?q=Dubininskaya+Ulitsa+96+Moscow+Russia">
            Dubininskaya Ulitsa, 96, Moscow, Russia, 115093
          </a>
        </div>
        <div>
          <p>Working Hours</p>24 hours a day
        </div>
      </div>
      <a href="https://maps.google.com/?q=Dubininskaya+Ulitsa+96+Moscow+Russia">
        <img className={s.map} src={map} alt="Store location in Moscow" />
      </a>
    </footer>
  )
}
