import Reveal from './Reveal'
import { ArrowRight, Phone } from 'lucide-react'
import { CONTACT } from '../data'

export default function CTA() {
  return (
    <section className="cta section">
      <div className="container">
        <Reveal className="cta-inner" y={40}>
          <span className="eyebrow centered">Begin the Transformation</span>
          <h2>
            Ready to elevate your <span className="gold-text">machine?</span>
          </h2>
          <p>
            Book a private consultation and let&rsquo;s design something
            unforgettable.
          </p>
          <div className="cta-actions">
            <a href="#contact" className="btn btn-gold">
              Book a Consultation <ArrowRight size={18} />
            </a>
            <a href={CONTACT.phoneHref} className="btn btn-ghost">
              <Phone size={18} /> {CONTACT.phoneDisplay}
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
