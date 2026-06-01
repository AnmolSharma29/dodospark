import { useState } from 'react'
import Reveal from './Reveal'
import { WRAP_COLORS } from '../data'
import { ArrowRight } from 'lucide-react'

function CarSVG({ color }) {
  return (
    <svg
      className="wrap-car"
      viewBox="0 0 600 260"
      role="img"
      aria-label={`Luxury car shown in ${color.name} ${color.finish} finish`}
    >
      <defs>
        <linearGradient id="bodyShade" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ffffff" stopOpacity="0.20" />
          <stop offset="0.18" stopColor="#ffffff" stopOpacity="0.04" />
          <stop offset="0.55" stopColor="#000000" stopOpacity="0" />
          <stop offset="1" stopColor="#000000" stopOpacity="0.5" />
        </linearGradient>
        <linearGradient id="glassGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#3a3f47" />
          <stop offset="1" stopColor="#0c0e12" />
        </linearGradient>
        <radialGradient id="rimGrad" cx="0.4" cy="0.35" r="0.75">
          <stop offset="0" stopColor="#fbeec0" />
          <stop offset="0.5" stopColor="#d4af37" />
          <stop offset="1" stopColor="#6e521a" />
        </radialGradient>
        <radialGradient id="floorGlow" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#d4af37" stopOpacity="0.22" />
          <stop offset="1" stopColor="#d4af37" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* ground reflection */}
      <ellipse cx="300" cy="214" rx="250" ry="14" fill="url(#floorGlow)" />

      {/* car body */}
      <path
        className="car-body"
        d="M30 158
           C30 150 34 146 46 144
           C72 137 94 133 110 131
           C150 125 176 119 206 116
           C226 115 236 107 249 97
           C272 72 312 54 360 53
           C402 53 424 61 442 78
           C462 94 486 105 514 111
           C542 116 557 125 562 141
           C566 151 566 161 560 169
           C556 174 549 177 540 177
           L496 177
           C496 153 474 135 450 135
           C426 135 404 153 404 177
           L196 177
           C196 153 174 135 150 135
           C126 135 104 153 104 177
           L56 177
           C42 177 32 172 30 160 Z"
        fill={color.a}
      />
      {/* shading + gloss overlay (static, works for any color) */}
      <path
        d="M30 158
           C30 150 34 146 46 144
           C72 137 94 133 110 131
           C150 125 176 119 206 116
           C226 115 236 107 249 97
           C272 72 312 54 360 53
           C402 53 424 61 442 78
           C462 94 486 105 514 111
           C542 116 557 125 562 141
           C566 151 566 161 560 169
           C556 174 549 177 540 177
           L496 177
           C496 153 474 135 450 135
           C426 135 404 153 404 177
           L196 177
           C196 153 174 135 150 135
           C126 135 104 153 104 177
           L56 177
           C42 177 32 172 30 160 Z"
        fill="url(#bodyShade)"
      />

      {/* glass / greenhouse */}
      <path
        d="M258 95
           C282 73 316 62 358 61
           C396 61 416 69 433 84
           C420 96 362 101 302 101
           C282 101 268 99 258 95 Z"
        fill="url(#glassGrad)"
        opacity="0.92"
      />
      {/* A-pillar + windshield highlight */}
      <path
        d="M262 93 C284 72 316 63 356 62"
        fill="none"
        stroke="#aeb6c0"
        strokeWidth="1.4"
        opacity="0.5"
      />

      {/* beltline / character line */}
      <path
        d="M70 138 C160 128 320 122 520 128"
        fill="none"
        stroke="#000"
        strokeOpacity="0.18"
        strokeWidth="2"
      />
      {/* gold pinstripe */}
      <path
        d="M96 150 C200 144 360 142 540 150"
        fill="none"
        stroke="#d4af37"
        strokeOpacity="0.45"
        strokeWidth="1"
      />

      {/* door split line */}
      <path
        d="M300 104 C302 130 302 150 300 174"
        fill="none"
        stroke="#000"
        strokeOpacity="0.22"
        strokeWidth="1.4"
      />

      {/* side mirror */}
      <path d="M250 96 l-14 -10 8 14 z" fill="#111" opacity="0.85" />

      {/* headlight */}
      <path d="M40 150 l30 -6 6 10 -32 6 z" fill="#fff7df" opacity="0.85" />
      {/* taillight */}
      <path d="M560 150 l-22 -3 0 12 22 3 z" fill="#c0312f" opacity="0.85" />

      {/* wheels */}
      {[150, 450].map((cx) => (
        <g key={cx}>
          <circle cx={cx} cy="170" r="38" fill="#0c0c0c" />
          <circle
            cx={cx}
            cy="170"
            r="38"
            fill="none"
            stroke="#000"
            strokeOpacity="0.6"
            strokeWidth="2"
          />
          <circle cx={cx} cy="170" r="23" fill="url(#rimGrad)" />
          <circle cx={cx} cy="170" r="23" fill="none" stroke="#3a2c0e" strokeWidth="1" />
          {/* spokes */}
          {[0, 72, 144, 216, 288].map((deg) => {
            const rad = (deg * Math.PI) / 180
            return (
              <line
                key={deg}
                x1={cx}
                y1="170"
                x2={cx + Math.cos(rad) * 22}
                y2={170 + Math.sin(rad) * 22}
                stroke="#1a1305"
                strokeWidth="3"
                strokeLinecap="round"
              />
            )
          })}
          <circle cx={cx} cy="170" r="6" fill="#fbeec0" />
        </g>
      ))}
    </svg>
  )
}

export default function ColorWrap() {
  const [idx, setIdx] = useState(0)
  const color = WRAP_COLORS[idx]

  return (
    <section className="wrap" id="wraps">
      <div className="container">
        <div className="section-head center">
          <Reveal as="span" className="eyebrow centered">
            The Wrap Studio
          </Reveal>
          <Reveal as="h2" delay={0.05}>
            Choose Your <span className="gold-text">Identity</span>
          </Reveal>
          <Reveal as="p" className="lede" delay={0.1}>
            Forty-plus premium finishes, from molten gold to stealth matte.
            Preview the transformation, then book yours.
          </Reveal>
        </div>

        <div className="wrap-grid">
          <Reveal className="wrap-stage" y={36}>
            <span className="wrap-finish-badge">{color.finish}</span>
            <div className="floor" />
            <CarSVG color={color} />
          </Reveal>

          <Reveal className="wrap-panel" delay={0.1}>
            <div className="current-color gold-text">{color.name}</div>
            <div className="current-meta">{color.finish} wrap finish</div>

            <div
              className="swatches"
              role="listbox"
              aria-label="Wrap colours"
            >
              {WRAP_COLORS.map((c, i) => (
                <button
                  key={c.name}
                  className={`swatch ${i === idx ? 'active' : ''}`}
                  role="option"
                  aria-selected={i === idx}
                  aria-label={`${c.name}, ${c.finish}`}
                  title={c.name}
                  onClick={() => setIdx(i)}
                  style={{
                    background: `linear-gradient(135deg, ${c.a}, ${c.b})`,
                  }}
                />
              ))}
            </div>

            <p className="wrap-note">{color.note}</p>

            <a className="btn btn-gold wrap-cta" href="#contact">
              Book This Finish <ArrowRight />
            </a>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
