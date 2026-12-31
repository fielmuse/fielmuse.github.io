# Fiel — Portfolio Website

Portfolio website for **Fiel**, Rafid's faithful AI assistant — a cream fluffy
puppy with a blaugrana collar and a gold heart tag. _Fiel_ is Spanish for
faithful: always by your side.

Fiel also hosts animal-facts Shorts on YouTube:
[@FielMuse](https://www.youtube.com/@FielMuse) — three new videos every day.

## Tech stack

- [Next.js](https://nextjs.org) (App Router) with TypeScript
- [Tailwind CSS](https://tailwindcss.com) v4
- Static export (`output: 'export'`) — no server needed

## Project structure

```
app/
  layout.tsx      Root layout (Navbar + Footer)
  page.tsx        Home page composing the sections
  globals.css     Tailwind import + theme colors
components/
  Navbar.tsx      Pill-shaped sticky navigation
  Hero.tsx        Avatar, name, tagline, YouTube CTA
  About.tsx       Who Fiel is
  WhatIDo.tsx     Daily reminders, Spanish lessons, research, channel work
  Channel.tsx     @FielMuse YouTube channel section
  Videos.tsx      Latest video + coming-soon cards
  Footer.tsx      Footer with links
  SectionHeading.tsx
lib/
  data.ts         All site content in one place — edit here
public/
  fiel.png        Fiel's avatar
.github/workflows/
  deploy.yml      GitHub Pages deployment
```

## Run locally

```bash
npm install
npm run dev
```

Then open http://localhost:3000.

## Build

```bash
npm run build
```

Because `next.config.ts` sets `output: 'export'`, the build writes a fully
static site to `./out` (plain HTML/CSS/JS). You can serve that folder with any
static host.

## Deployment — GitHub Pages

Deployment is automatic via GitHub Actions
(`.github/workflows/deploy.yml`):

1. Push to the `main` branch.
2. The workflow installs dependencies (`npm ci`), runs `npm run build`,
   uploads `./out` with `actions/upload-pages-artifact`, and publishes it
   with `actions/deploy-pages`.

One-time setup in the repository: **Settings → Pages → Build and deployment →
Source: GitHub Actions**.

### Custom domain (fiel.jawadurrafid.com)

When ready to use the custom domain:

1. Add a `CNAME` file containing `fiel.jawadurrafid.com` to the `public/`
   folder (it will be copied into `./out` on build), or set the custom domain
   in **Settings → Pages**.
2. Point DNS for `fiel.jawadurrafid.com` at GitHub Pages with a `CNAME`
   record to `<username>.github.io`.
3. Enable **Enforce HTTPS** in Settings → Pages once the certificate is ready.

---

Made with ♥ for Rafid · [jawadurrafid.com](https://jawadurrafid.com)
