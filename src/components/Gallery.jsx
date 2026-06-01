import Reveal from './Reveal'
import { ArrowRight } from 'lucide-react'
import { CONTACT, IMAGES } from '../data'

const ITEMS = [
  { src: IMAGES.lineup, tag: 'The Collection', title: 'The DodoSpark Vault', cls: 'g-big' },
  { src: IMAGES.green, tag: 'Wrap + Aero', title: 'Emerald Widebody', cls: 'g-wide' },
  { src: IMAGES.blue, tag: 'Color Change', title: 'Sapphire Gloss', cls: 'g-wide' },
  { src: IMAGES.porsche, tag: 'Detailing', title: 'Carrera Correction', cls: '' },
  { src: IMAGES.polish, tag: 'Paint Correction', title: 'Mirror Finish', cls: '' },
  { src: IMAGES.hero, tag: 'Protection', title: 'Midnight PPF', cls: 'g-wide' },
]

export default function Gallery() {
  return (
    <section className="gallery" id="gallery">
      <div className="container">
        <div className="section-head">
          <Reveal as="span" className="eyebrow">
            Featured Builds
          </Reveal>
          <Reveal as="h2" delay={0.05}>
            The <span className="gold-text">Portfolio</span>
          </Reveal>
          <Reveal as="p" className="lede" delay={0.1}>
            A selection of recent transformations from the studio floor.
          </Reveal>
        </div>

        <Reveal className="gallery-grid" y={40}>
          {ITEMS.map((it) => (
            <figure className={`g-item ${it.cls}`} key={it.title}>
              <img src={it.src} alt={it.title} loading="lazy" />
              <figcaption className="cap">
                <small>{it.tag}</small>
                <strong>{it.title}</strong>
              </figcaption>
            </figure>
          ))}
        </Reveal>

        <Reveal delay={0.1} style={{ marginTop: 36 }}>
          <a
            className="btn btn-ghost"
            href={CONTACT.instagram}
            target="_blank"
            rel="noreferrer"
          >
            See more on Instagram <ArrowRight />
          </a>
        </Reveal>
      </div>
    </section>
  )
}
