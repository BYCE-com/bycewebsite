# BYCE Website

The public website of BYCE, a gym membership for Kerala.

**Live:** https://www.byce.in

Built with Next.js (App Router), React, TypeScript and Tailwind CSS. Animations use Motion, GSAP and Three.js. Every page is static: there is no database, login or API, and no environment variables to set.

## Pages

| Address | File |
|---|---|
| `/` | `app/page.tsx` |
| `/contact` | `app/contact/page.tsx` |
| `/privacy` | `app/privacy/page.tsx` |
| `/terms` | `app/terms/page.tsx` |

The Google sign-in screen in the BYCE apps links to the privacy and terms pages, so keep those addresses working.

## Run it

Needs Node.js 20.9 or later.

```bash
npm install
npm run dev      # http://localhost:3000
```

## Build it

```bash
npm run build
```

The finished site is written to `.next-byce/` as plain HTML files. `npm start` does not work with this kind of build. To look at the result, use any static file server, for example:

```bash
npx serve .next-byce
```

## Deploy it

The site is hosted on Vercel, in the project `byce`, which is connected to this repository. A push to `main` should start a new deployment. If a build fails, the version already online stays online.

The domain `byce.in` forwards to `www.byce.in`.

## How it is put together

| Path | What's in it |
|---|---|
| `app/` | Pages, the shared layout and `globals.css` |
| `components/` | Page sections and animations. `legal-shell.tsx` is the frame for the contact, privacy and terms pages |
| `public/images/` | The site's own images and video |
| `tailwind.config.ts` | Tailwind settings |
| `.agents/skills/byce-editorial-theme/` | The design guide: colours, type and components |

Many of the photos load from Unsplash. The contact links open an email to info@byce.in.
