import Reveal from './Reveal'
import { Star } from 'lucide-react'

const TESTIMONIALS = [
  {
    quote:
      'They wrapped my Continental GT in satin bronze and the finish is simply unreal. Every edge, every seam — perfect. The car stops traffic now.',
    name: 'Aarav Mehta',
    car: 'Bentley Continental GT',
  },
  {
    quote:
      'Three rounds of paint correction brought my Carrera back from years of swirl marks. The depth of gloss is better than the day I bought it.',
    name: 'Kabir Singh',
    car: 'Porsche 911 Carrera',
  },
  {
    quote:
      'A full body kit and ceramic coating, delivered exactly on time and exactly as promised. DodoSpark treats your car like their own masterpiece.',
    name: 'Rhea Kapoor',
    car: 'Lamborghini Huracán',
  },
]

export default function Testimonials() {
  return (
    <section className="testi section">
      <div className="container">
        <div className="section-head center">
          <Reveal as="span" className="eyebrow centered">
            Owners Speak
          </Reveal>
          <Reveal as="h2" delay={0.05}>
            Trusted by <span className="gold-text">Connoisseurs</span>
          </Reveal>
          <Reveal as="p" className="lede" delay={0.1}>
            The most discerning owners in the country bring us their machines.
            Here is what they say.
          </Reveal>
        </div>

        <div className="testi-grid">
          {TESTIMONIALS.map((t, i) => (
            <Reveal key={t.name} className="testi-card" delay={0.08 * i} y={36}>
              <div className="quote-mark">&ldquo;</div>
              <p>{t.quote}</p>
              <div className="testi-stars" aria-label="5 out of 5 stars">
                {Array.from({ length: 5 }).map((_, s) => (
                  <Star key={s} />
                ))}
              </div>
              <div className="testi-author">
                {t.name}
                <small>{t.car}</small>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
