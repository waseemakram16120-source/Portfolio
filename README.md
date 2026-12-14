# Muhammad Waseem Akram — Portfolio (React + Vite)

Personal portfolio for Muhammad Waseem Akram, Final Year BSCS student at
COMSATS University Vehari (Reg No FA23-BCS-039). Dark theme with an
orange-to-gold gradient accent, matching the reference design.

## Run locally

```bash
npm install
npm run dev        # http://localhost:5173
```

## Build

```bash
npm run build      # outputs to dist/
npm run preview    # serve the production build locally
```

## Deploy on Vercel

1. Push this folder to a GitHub repository.
2. In Vercel: **Add New → Project → Import** that repository.
3. Framework preset: **Vite**. Build command `npm run build`, output directory `dist`.
4. Deploy — no environment variables are needed.

## Structure

The live site is **`index.html`** — one hand-written page with its CSS and
JavaScript inline. Vite copies it and `public/` into `dist/`. (The React code in
`src/` is an older version that `index.html` does not load.)

- `index.html` — all content, styles and scripts. Case studies are `<template id="case-…">`
  blocks near the end of the page.
- `public/images/profile-new.jpg` — original profile photo; `profile-*.{webp,jpg}` (original background)
  and `profile-gradient-*.{webp,jpg}` (background removed, brand gradient) at 400/800/1000px
- `public/images/projects/` — project covers and case-study screenshots (WebP, several widths)
- `public/images/og-image.jpg` — 1200×630 social share image; favicons in `public/`
- `public/robots.txt`, `public/sitemap.xml` — for search engines

## To do (needs your input)

Search `index.html` for `TODO`:

- **Contact form:** paste your Formspree endpoint into `data-endpoint` on `#contactForm`.
  Until then the form opens the visitor's email app.
- Confirm the Mohsin FutureTech role wording and dates.
- Confirm the stack and category of AI Mock Interview Coach and doctorhub.

## Notes

- Reviews start empty on purpose — no fake testimonials. Visitors can add one
  with the Write-a-Review form; it is kept for the session only (static site).
- The theme choice is remembered in `localStorage`; the default is dark.
- Animations are turned off for visitors who ask for reduced motion.
