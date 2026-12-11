import s from './Footer.module.css'
export default function Footer() {
  return (
    <footer className={'container ' + s.footer}>
      <h2>Contact</h2>
      <div className={s.grid}>
        <div>
          <p>Phone</p>
          <a href="tel:+499999999999">+49 999 999 99 99</a>
        </div>
        <div>
          <p>Socials</p>
          <div className={s.socials}>
            <a href="https://www.instagram.com/" aria-label="Instagram">
              <svg viewBox="0 0 40 40">
                <rect x="3" y="3" width="34" height="34" rx="10" />
                <circle cx="20" cy="20" r="8" />
                <circle cx="30" cy="10" r="1" />
              </svg>
            </a>
            <a href="https://wa.me/499999999999" aria-label="WhatsApp">
              <svg viewBox="0 0 40 40">
                <path d="M4 36l2-9A17 17 0 1 1 14 35Z" />
                <path
                  fill="currentColor"
                  stroke="none"
                  d="M11 12q4-5 6 3l-2 3q2 5 7 7l3-3q9 3 3 7c-6 4-22-11-17-17"
                />
              </svg>
            </a>
          </div>
        </div>
        <div>
          <p>Address</p>
          <a href="https://maps.google.com/?q=Linkstrasse+2+Berlin">
            Linkstraße 2, 8 OG, 10785, Berlin, Deutschland
          </a>
        </div>
        <div>
          <p>Working Hours</p>24 hours a day
        </div>
      </div>
      <iframe
        title="Store location in Berlin"
        loading="lazy"
        src="https://maps.google.com/maps?q=Linkstrasse+2+Berlin&z=15&output=embed"
      />
    </footer>
  )
}
