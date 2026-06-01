import { motion } from 'framer-motion'
import { ArrowRight, Phone } from 'lucide-react'
import { CONTACT, IMAGES } from '../data'

const container = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.12, delayChildren: 0.15 },
  },
}
const item = {
  hidden: { opacity: 0, y: 30 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.9, ease: [0.22, 1, 0.36, 1] },
  },
}

export default function Hero() {
  return (
    <section className="hero" id="top">
      <div className="hero-bg">
        <img src={IMAGES.hero} alt="" aria-hidden="true" />
      </div>
      <div className="hero-glow" />

      <div className="container">
        <motion.div
          className="hero-content"
          variants={container}
          initial="hidden"
          animate="show"
        >
          <motion.img
            className="hero-logo"
            src="/logo.png"
            alt="DodoSpark — Luxury Car Maintenance"
            variants={item}
          />

          <motion.span className="eyebrow" variants={item}>
            Luxury Car Maintenance · India
          </motion.span>

          <motion.h1 variants={item}>
            Where Precision
            <em className="gold-text">Meets Prestige.</em>
          </motion.h1>

          <motion.p className="hero-sub" variants={item}>
            A bespoke atelier for the automotive connoisseur — modification kits,
            flawless paint correction, and couture color wraps, executed to
            concours standards.
          </motion.p>

          <motion.div className="hero-actions" variants={item}>
            <a className="btn btn-gold" href="#contact">
              Book a Consultation <ArrowRight />
            </a>
            <a className="btn btn-ghost" href="#services">
              Explore Services
            </a>
          </motion.div>

          <motion.div className="hero-meta" variants={item}>
            <div className="stat">
              <strong className="gold-text">12+</strong>
              <span>Years of Craft</span>
            </div>
            <div className="stat">
              <strong className="gold-text">3,400+</strong>
              <span>Cars Transformed</span>
            </div>
            <div className="stat">
              <strong className="gold-text">40+</strong>
              <span>Wrap Finishes</span>
            </div>
            <a className="nav-phone" href={CONTACT.phoneHref} style={{ alignSelf: 'center' }}>
              <Phone /> {CONTACT.phoneDisplay}
            </a>
          </motion.div>
        </motion.div>
      </div>

      <div className="scroll-cue" aria-hidden="true">
        <span>Scroll</span>
        <span className="line" />
      </div>
    </section>
  )
}
