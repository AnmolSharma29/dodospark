import Reveal from './Reveal'
import {
  Wrench,
  Sparkles,
  SprayCan,
  ShieldCheck,
  Armchair,
  Gauge,
} from 'lucide-react'

const SERVICES = [
  {
    icon: Wrench,
    title: 'Modification Kit Installation',
    desc: 'Precision fitment of full body kits, widebody conversions, aero, splitters and bespoke exhaust systems — engineered, never improvised.',
    tags: ['Body Kits', 'Aero', 'Exhaust', 'Suspension'],
  },
  {
    icon: Sparkles,
    title: 'Polishing & Paint Correction',
    desc: 'Multi-stage machine correction that lifts swirls, holograms and oxidation to restore a liquid, mirror-deep gloss to the original paint.',
    tags: ['Swirl Removal', 'Gloss Restore', 'Machine Polish'],
  },
  {
    icon: SprayCan,
    title: 'Color Wraps & Vinyl',
    desc: 'Full color-change wraps in gloss, satin, matte and chrome. Accent wraps, roof contrasts and chrome delete — reversible, flawless, edge-sealed.',
    tags: ['Full Wrap', 'Chrome Delete', '40+ Finishes'],
  },
  {
    icon: ShieldCheck,
    title: 'Ceramic Coating & PPF',
    desc: 'Self-healing paint protection film and 9H ceramic coatings that guard against stone chips, UV and chemical etching for years of shine.',
    tags: ['9H Ceramic', 'PPF', 'Hydrophobic'],
  },
  {
    icon: Armchair,
    title: 'Interior Detailing & Restyling',
    desc: 'Concours-grade deep cleaning, leather restoration, Alcantara retrims and custom stitching that make the cabin feel showroom-new.',
    tags: ['Leather Care', 'Retrim', 'Deep Clean'],
  },
  {
    icon: Gauge,
    title: 'Performance Tuning',
    desc: 'Dyno-verified ECU remapping, intake and exhaust upgrades that unlock real, reliable power while preserving the character of your machine.',
    tags: ['ECU Remap', 'Intake', 'Dyno Tuned'],
  },
]

export default function Services() {
  return (
    <section className="services" id="services">
      <div className="container">
        <div className="section-head center">
          <Reveal as="span" className="eyebrow centered">
            What We Do
          </Reveal>
          <Reveal as="h2" delay={0.05}>
            A Complete <span className="gold-text">Luxury</span> Discipline
          </Reveal>
          <Reveal as="p" className="lede" delay={0.1}>
            Six specialised services, one obsessive standard. Choose a single
            transformation or commission the full programme.
          </Reveal>
        </div>

        <div className="services-grid">
          {SERVICES.map((s, i) => {
            const Icon = s.icon
            return (
              <Reveal
                key={s.title}
                className="service-card"
                delay={0.05 * (i % 3)}
                y={36}
              >
                <span className="service-num">
                  {String(i + 1).padStart(2, '0')} / 06
                </span>
                <div className="service-icon">
                  <Icon strokeWidth={1.4} />
                </div>
                <h3>{s.title}</h3>
                <p>{s.desc}</p>
                <div className="service-tags">
                  {s.tags.map((t) => (
                    <span key={t}>{t}</span>
                  ))}
                </div>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
