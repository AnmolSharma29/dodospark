const WORDS = [
  'Body Kits',
  'Ceramic Coating',
  'Color Wraps',
  'Paint Correction',
  'Detailing',
  'Performance Tuning',
  'Paint Protection Film',
  'Alloy Refinishing',
]

export default function Marquee() {
  // duplicate the list so the loop is seamless
  const loop = [...WORDS, ...WORDS]
  return (
    <div className="marquee" aria-hidden="true">
      <div className="marquee-track">
        {loop.map((w, i) => (
          <span key={i} style={{ display: 'inline-flex', gap: 38, alignItems: 'center' }}>
            <span className="marquee-item">{w}</span>
            <span className="marquee-dot">◆</span>
          </span>
        ))}
      </div>
    </div>
  )
}
