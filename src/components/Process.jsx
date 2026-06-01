import Reveal from './Reveal'

const STEPS = [
  {
    title: 'Consultation',
    desc: 'We study your car, your taste and your ambitions — then advise candidly on what will elevate it most.',
  },
  {
    title: 'Bespoke Plan',
    desc: 'A tailored proposal: finishes, materials, timelines and a fixed quote. No surprises, only clarity.',
  },
  {
    title: 'Craftsmanship',
    desc: 'Your machine enters our climate-controlled studio, where master technicians execute every detail by hand.',
  },
  {
    title: 'Reveal & Aftercare',
    desc: 'A concours hand-over, full documentation and a dedicated aftercare programme to protect the work for years.',
  },
]

export default function Process() {
  return (
    <section className="process section" id="process">
      <div className="container">
        <div className="section-head center">
          <Reveal as="span" className="eyebrow centered">
            How We Work
          </Reveal>
          <Reveal as="h2" delay={0.05}>
            The <span className="gold-text">DodoSpark</span> Method
          </Reveal>
          <Reveal as="p" className="lede" delay={0.1}>
            A disciplined, four-stage journey from first conversation to the
            moment you take the wheel.
          </Reveal>
        </div>

        <div className="steps">
          {STEPS.map((s, i) => (
            <Reveal key={s.title} className="step" delay={0.08 * i} y={36}>
              <div className="step-num">{String(i + 1).padStart(2, '0')}</div>
              <h3>{s.title}</h3>
              <p>{s.desc}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
