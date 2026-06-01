# DodoSpark — Luxury Car Maintenance

A bespoke, single-page marketing website for **DodoSpark**, a luxury car
maintenance brand offering modification kit installation, paint correction &
polishing, colour wraps, ceramic coating / PPF, interior detailing and
performance tuning.

Built with **React 19.2.6** + **Vite**, a black-and-gold theme, the **Cinzel**
and **Cormorant Garamond** serif fonts, and scroll-reveal animations powered by
Framer Motion.

---

## Tech stack

| Tool | Version |
| --- | --- |
| React / React DOM | `19.2.6` (pinned, as requested) |
| Vite | `^8` |
| @vitejs/plugin-react | `^6` |
| framer-motion | `^12` |
| lucide-react (icons) | `^1` |

---

## Getting started

You need [Node.js](https://nodejs.org/) 18+ installed.

```bash
# 1. install dependencies
npm install

# 2. start the dev server (hot reload)
npm run dev

# 3. build for production (outputs to /dist)
npm run build

# 4. preview the production build locally
npm run preview
```

The dev server prints a local URL (typically `http://localhost:5173`).

---

## Project structure

```
dodospark/
├─ public/
│  ├─ logo.png        # the DodoSpark logo (used in nav, hero, footer)
│  └─ favicon.png
├─ src/
│  ├─ components/     # one file per section
│  ├─ data.js         # ← all content, images & contact details live here
│  ├─ index.css       # full design system (colours, fonts, layout)
│  ├─ App.jsx
│  └─ main.jsx
├─ index.html
└─ vite.config.js
```

---

## Customising

**Contact details, images and wrap colours** are all centralised in
[`src/data.js`](src/data.js):

- `CONTACT` — phone, email and Instagram (already set to
  `+91 95586 95695`, `contact@dodospark.in`, `@dodospark.in`).
- `IMAGES` — the photography. These are hot-linked from
  [Unsplash](https://unsplash.com) under the free **Unsplash License**
  (free for commercial use, no attribution required). To use your own photos,
  drop them in `public/` and point each key at e.g. `/my-photo.jpg`.
- `WRAP_COLORS` — the finishes shown in the interactive "Choose Your Identity"
  colour-wrap configurator.

**Colours & fonts** live as CSS variables at the top of
[`src/index.css`](src/index.css) (`--gold-grad`, `--bg`, `--font-display`, …).

**Text content** for each section lives at the top of its component file in
`src/components/`.

---

## Sections

Navbar · Hero · scrolling marquee · About / The Atelier · Services ·
interactive Colour-Wrap configurator · Gallery · Process · animated Stats ·
Testimonials · Call-to-action · Contact (with booking form) · Footer.

---

## Notes

- The contact form is **front-end only** — on submit it shows a success state.
  Wire it to your email service, CRM or a backend endpoint to receive real
  enquiries.
- All imagery is loaded from Unsplash's CDN, so an internet connection is
  required to display the photos in development and production. Swap in local
  files (see *Customising*) if you prefer to self-host them.
