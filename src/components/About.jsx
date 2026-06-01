import Reveal from './Reveal'
import { IMAGES } from '../data'

export default function About() {
  return (
    <section className="about" id="about">
      <div className="container about-grid">
        <div className="about-copy">
          <Reveal as="span" className="eyebrow">
            The Atelier
          </Reveal>
          <Reveal as="h2" delay={0.05}>
            We don't service cars.
            <br />
            We <span className="gold-text">elevate</span> them.
          </Reveal>
          <Reveal as="p" delay={0.1}>
            DodoSpark is where engineering discipline meets obsessive
            craftsmanship. Every vehicle that enters our studio is treated as a
            commission — measured, masked, and finished by specialists who have
            spent careers perfecting a single discipline.
          </Reveal>
          <Reveal as="p" delay={0.15}>
            From full body-kit transformations to mirror-deep paint correction
            and couture color wraps, we work exclusively with premium materials
            and a no-compromise process. The result is a finish that looks, and
            lasts, like it cost what it should.
          </Reveal>
          <Reveal className="signature" delay={0.2}>
            “Detail is not the detail. It is the design.”
            <small>— The DodoSpark Standard</small>
          </Reveal>
        </div>

        <Reveal className="about-media" delay={0.1} y={40}>
          <div className="outline" />
          <div className="frame">
            <img src={IMAGES.porsche} alt="A detailed luxury sports car at DodoSpark" />
          </div>
          <div className="about-badge">
            <strong className="gold-text">100%</strong>
            <span>Concours Finish</span>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
