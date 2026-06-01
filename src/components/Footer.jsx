import { Phone, Mail } from 'lucide-react'
import InstagramIcon from './InstagramIcon'
import { CONTACT } from '../data'

const SERVICES = [
  'Modification Kits',
  'Paint Correction',
  'Color Wraps',
  'Ceramic & PPF',
  'Interior Detailing',
  'Performance Tuning',
]

const EXPLORE = [
  { label: 'Services', href: '#services' },
  { label: 'Color Wraps', href: '#wraps' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Process', href: '#process' },
  { label: 'Contact', href: '#contact' },
]

const year = new Date().getFullYear()

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <img src="/logo.png" alt="DodoSpark" />
            <p>
              India&rsquo;s atelier for luxury car transformation — modification,
              correction, protection and bespoke colour wraps, executed to a
              concours standard.
            </p>
            <div className="footer-social">
              <a
                href={CONTACT.instagram}
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram"
              >
                <InstagramIcon />
              </a>
              <a href={CONTACT.phoneHref} aria-label="Call">
                <Phone />
              </a>
              <a href={CONTACT.emailHref} aria-label="Email">
                <Mail />
              </a>
            </div>
          </div>

          <div className="footer-col">
            <h4>Services</h4>
            <ul>
              {SERVICES.map((s) => (
                <li key={s}>
                  <a href="#services">{s}</a>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer-col">
            <h4>Explore</h4>
            <ul>
              {EXPLORE.map((e) => (
                <li key={e.label}>
                  <a href={e.href}>{e.label}</a>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer-col">
            <h4>Contact</h4>
            <ul>
              <li>
                <a href={CONTACT.phoneHref}>{CONTACT.phoneDisplay}</a>
              </li>
              <li>
                <a href={CONTACT.emailHref}>{CONTACT.email}</a>
              </li>
              <li>
                <a href={CONTACT.instagram} target="_blank" rel="noreferrer">
                  {CONTACT.instagramHandle}
                </a>
              </li>
              <li>Gurugram, India</li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <span>© {year} DodoSpark. All rights reserved.</span>
          <span className="made">Crafted in India</span>
        </div>
      </div>
    </footer>
  )
}
