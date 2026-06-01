import { useState } from 'react'
import Reveal from './Reveal'
import { Phone, Mail, MapPin, Clock, Check, ArrowRight } from 'lucide-react'
import InstagramIcon from './InstagramIcon'
import { CONTACT } from '../data'

const SERVICE_OPTIONS = [
  'Modification Kit Installation',
  'Polishing & Paint Correction',
  'Color Wraps & Vinyl',
  'Ceramic Coating & PPF',
  'Interior Detailing & Restyling',
  'Performance Tuning',
  'Something Else',
]

const ROWS = [
  {
    icon: Phone,
    label: 'Call Us',
    value: CONTACT.phoneDisplay,
    href: CONTACT.phoneHref,
  },
  {
    icon: Mail,
    label: 'Email',
    value: CONTACT.email,
    href: CONTACT.emailHref,
  },
  {
    icon: InstagramIcon,
    label: 'Instagram',
    value: CONTACT.instagramHandle,
    href: CONTACT.instagram,
  },
  {
    icon: MapPin,
    label: 'Studio',
    value: 'Gurugram, India',
    href: null,
  },
  {
    icon: Clock,
    label: 'Hours',
    value: 'Mon–Sat · 10am – 8pm',
    href: null,
  },
]

const EMPTY = { name: '', phone: '', email: '', car: '', service: '', message: '' }

export default function Contact() {
  const [form, setForm] = useState(EMPTY)
  const [sent, setSent] = useState(false)

  const update = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }))

  const handleSubmit = (e) => {
    e.preventDefault()
    setSent(true)
  }

  return (
    <section className="contact section" id="contact">
      <div className="container">
        <div className="section-head center">
          <Reveal as="span" className="eyebrow centered">
            Get in Touch
          </Reveal>
          <Reveal as="h2" delay={0.05}>
            Let&rsquo;s Build Something <span className="gold-text">Iconic</span>
          </Reveal>
          <Reveal as="p" className="lede" delay={0.1}>
            Tell us about your car and what you have in mind. We&rsquo;ll be in
            touch within one business day.
          </Reveal>
        </div>

        <div className="contact-grid">
          <Reveal className="contact-info" y={32}>
            <h3>Speak with the studio</h3>
            <p>
              Whether it&rsquo;s a full transformation or a single detail, our
              team is ready to advise.
            </p>
            <div className="contact-list">
              {ROWS.map((r) => {
                const Icon = r.icon
                const inner = (
                  <>
                    <span className="ic">
                      <Icon strokeWidth={1.5} />
                    </span>
                    <span className="meta">
                      <small>{r.label}</small>
                      <strong>{r.value}</strong>
                    </span>
                  </>
                )
                return r.href ? (
                  <a
                    key={r.label}
                    className="contact-row"
                    href={r.href}
                    target={r.href.startsWith('http') ? '_blank' : undefined}
                    rel={r.href.startsWith('http') ? 'noreferrer' : undefined}
                  >
                    {inner}
                  </a>
                ) : (
                  <div className="contact-row" key={r.label}>
                    {inner}
                  </div>
                )
              })}
            </div>
          </Reveal>

          <Reveal className="contact-form" delay={0.1} y={32}>
            {sent ? (
              <div className="form-success">
                <div className="ok">
                  <Check strokeWidth={2.4} />
                </div>
                <h3>Request received</h3>
                <p>
                  Thank you, {form.name || 'friend'}. Our team will reach out
                  shortly to arrange your consultation.
                </p>
                <button
                  type="button"
                  className="btn btn-ghost"
                  onClick={() => {
                    setForm(EMPTY)
                    setSent(false)
                  }}
                >
                  Send another request
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit}>
                <div className="form-row">
                  <div className="field">
                    <label htmlFor="name">Full Name</label>
                    <input
                      id="name"
                      name="name"
                      value={form.name}
                      onChange={update}
                      placeholder="Your name"
                      required
                    />
                  </div>
                  <div className="field">
                    <label htmlFor="phone">Phone</label>
                    <input
                      id="phone"
                      name="phone"
                      type="tel"
                      value={form.phone}
                      onChange={update}
                      placeholder="+91 ..."
                      required
                    />
                  </div>
                </div>

                <div className="form-row">
                  <div className="field">
                    <label htmlFor="email">Email</label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      value={form.email}
                      onChange={update}
                      placeholder="you@email.com"
                      required
                    />
                  </div>
                  <div className="field">
                    <label htmlFor="car">Car (Make &amp; Model)</label>
                    <input
                      id="car"
                      name="car"
                      value={form.car}
                      onChange={update}
                      placeholder="e.g. Porsche 911"
                    />
                  </div>
                </div>

                <div className="field">
                  <label htmlFor="service">Service of Interest</label>
                  <select
                    id="service"
                    name="service"
                    value={form.service}
                    onChange={update}
                    required
                  >
                    <option value="" disabled>
                      Select a service
                    </option>
                    {SERVICE_OPTIONS.map((o) => (
                      <option key={o} value={o}>
                        {o}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="field">
                  <label htmlFor="message">Project Details</label>
                  <textarea
                    id="message"
                    name="message"
                    value={form.message}
                    onChange={update}
                    placeholder="Tell us what you have in mind…"
                  />
                </div>

                <button type="submit" className="btn btn-gold btn-block form-submit">
                  Request Consultation <ArrowRight size={18} />
                </button>
              </form>
            )}
          </Reveal>
        </div>
      </div>
    </section>
  )
}
