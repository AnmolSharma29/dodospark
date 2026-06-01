import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Phone, Menu, X, Mail } from 'lucide-react'
import InstagramIcon from './InstagramIcon'
import { CONTACT, NAV_LINKS } from '../data'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // lock body scroll while mobile menu is open
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  return (
    <>
      <header className={`nav ${scrolled ? 'scrolled' : ''}`}>
        <div className="container nav-inner">
          <a href="#top" className="brand" aria-label="DodoSpark home">
            <img src="/logo.png" alt="DodoSpark" />
            <span className="brand-name">
              DODOSPARK
              <small>Luxury Car Maintenance</small>
            </span>
          </a>

          <nav className="nav-links" aria-label="Primary">
            {NAV_LINKS.map((l) => (
              <a key={l.href} href={l.href}>
                {l.label}
              </a>
            ))}
          </nav>

          <div className="nav-cta">
            <a className="nav-phone" href={CONTACT.phoneHref}>
              <Phone /> {CONTACT.phoneDisplay}
            </a>
            <a className="btn btn-gold" href="#contact">
              Book Now
            </a>
            <button
              className="nav-toggle"
              aria-label="Open menu"
              onClick={() => setOpen(true)}
            >
              <Menu size={22} />
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            className="mobile-menu"
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="mobile-menu-top">
              <a
                href="#top"
                className="brand"
                onClick={() => setOpen(false)}
              >
                <img src="/logo.png" alt="DodoSpark" />
              </a>
              <button aria-label="Close menu" onClick={() => setOpen(false)}>
                <X size={26} />
              </button>
            </div>

            <nav className="mobile-links" aria-label="Mobile">
              {NAV_LINKS.map((l) => (
                <a key={l.href} href={l.href} onClick={() => setOpen(false)}>
                  {l.label}
                </a>
              ))}
            </nav>

            <div className="mobile-foot">
              <a href={CONTACT.phoneHref}>
                <Phone size={18} /> {CONTACT.phoneDisplay}
              </a>
              <a href={CONTACT.emailHref}>
                <Mail size={18} /> {CONTACT.email}
              </a>
              <a href={CONTACT.instagram} target="_blank" rel="noreferrer">
                <InstagramIcon size={18} /> {CONTACT.instagramHandle}
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
