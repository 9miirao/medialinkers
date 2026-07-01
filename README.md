# Media Linkers — Next.js Landing Page

Exact faithful Next.js 15 port of the Media Linkers HTML landing page.

## Stack
- Next.js 15 (App Router)
- TypeScript
- Tailwind CSS (utility layer)
- CSS Variables (matching original design tokens)
- Framer Motion (available, used selectively)
- Zero UI libraries

## Run Locally

```bash
npm install
npm run dev
```

Open http://localhost:3000

## Build

```bash
npm run build
npm start
```

## Structure

```
app/
  layout.tsx       Root layout + Google Fonts
  page.tsx         Composes all sections
components/
  Navbar.tsx       Header with nav links + mobile toggle
  Hero.tsx         Icon row + italic headline cycle + tilt dark card reel
  About.tsx        Split layout: animated SVG card + copy + CTA
  TrustedBy.tsx    Client logos strip
  Services.tsx     6-card grid with scroll reveal
  Results.tsx      Stats grid + animated dashboard SVG + testimonial rotator
  Process.tsx      5-step arrow flow with scroll reveal
  CTABand.tsx      Dark CTA band
  Industries.tsx   Scrolling tag rows + live analytics counter
  Footer.tsx       Footer
styles/
  globals.css      All CSS (exact port from original HTML)
```

## Design Tokens (CSS Variables)
| Var | Value |
|-----|-------|
| --ink | #16171b |
| --muted | #6c707a |
| --line | #e6e7eb |
| --bg2 | #f1f2f4 |
| --blob | #e4e5e9 |
| --pink | #ef127e |
| --blue | #2f57ff |
| --green | #3f8d3a |
