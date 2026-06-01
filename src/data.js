// ============================================================
// DodoSpark — shared content & assets
// All photography sourced from Unsplash under the free Unsplash
// License (free for commercial use, no attribution required).
// Swap any `?...` query for a different size/crop as needed.
// ============================================================

const u = (id, w = 1600) =>
  `https://images.unsplash.com/photo-${id}?q=80&w=${w}&auto=format&fit=crop`

export const IMAGES = {
  // Sleek black supercar in the dark — Leiada Krözjhen
  hero: u('1747770641554-a1c16ad4821e', 2400),
  // Dark green luxury car w/ alloys — Luke Miller
  green: u('1760688966071-0e75c84aa341', 1400),
  // Blue supercar in the dark — Valeriia Neganova
  blue: u('1681167816651-65c6c00264c4', 1400),
  // Dark blue Porsche 911 Carrera (rear) — CARTIST SARVAM
  porsche: u('1766819755230-c98b557e33fe', 1400),
  // Black supercars lined up indoors — Yuvraj Singh Parmar
  lineup: u('1753634349909-bdaee29607cb', 1400),
  // Detailer machine-polishing paint — Zac Nielson
  polish: u('1614888441158-de25f0ea4bc5', 1400),
}

export const CONTACT = {
  phoneDisplay: '+91 95586 95695',
  phoneHref: 'tel:+919558695695',
  email: 'contact@dodospark.in',
  emailHref: 'mailto:contact@dodospark.in',
  instagram: 'https://www.instagram.com/dodospark.in',
  instagramHandle: '@dodospark.in',
}

export const NAV_LINKS = [
  { label: 'Services', href: '#services' },
  { label: 'Color Wraps', href: '#wraps' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Process', href: '#process' },
  { label: 'Contact', href: '#contact' },
]

export const WRAP_COLORS = [
  { name: 'Liquid Gold', finish: 'Satin Metallic', a: '#e7c869', b: '#9a6f1e', note: 'Our signature flagship finish — molten, magnetic, unmistakably DodoSpark.' },
  { name: 'Stealth Black', finish: 'Matte', a: '#2a2a2a', b: '#0b0b0b', note: 'Light-absorbing matte that turns presence into intimidation.' },
  { name: 'Midnight Sapphire', finish: 'Gloss Metallic', a: '#2b4a8f', b: '#0e1c3f', note: 'Deep oceanic blue with a metallic flake that ignites under light.' },
  { name: 'British Racing', finish: 'Gloss', a: '#1f5d3a', b: '#0a2618', note: 'Heritage green for the purist. Timeless, restrained, fast.' },
  { name: 'Crimson Reserve', finish: 'Gloss', a: '#a01f24', b: '#4d0c0f', note: 'A confident, blood-deep red engineered to command attention.' },
  { name: 'Pearl White', finish: 'Pearlescent', a: '#f2efe6', b: '#c9c3b2', note: 'A shifting pearl that reads ivory, champagne and silver at once.' },
  { name: 'Gunmetal', finish: 'Satin', a: '#5b5f63', b: '#26292c', note: 'Industrial, architectural grey with quiet, expensive restraint.' },
  { name: 'Bronze Age', finish: 'Brushed Metallic', a: '#9c6b3a', b: '#4a2f16', note: 'Warm brushed bronze — sculpture, not just colour.' },
]
