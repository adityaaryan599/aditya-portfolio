# Aditya Prasad — Digital Universe Portfolio

Personal portfolio of **Aditya Prasad**, a CSE (AI & ML) student at
Government Engineering College, Khagaria (session 2025—2029), building web
projects and visual stories.

**Live site:** set `NEXT_PUBLIC_SITE_URL` to the deployed URL (see
[Environment variables](#environment-variables)). No production URL is
hard-coded in this repository yet.

## Features

- Dark navy, glassmorphism design with a Three.js / React Three Fiber
  "digital universe" hero scene (lighter and paused automatically on small
  screens, off-screen, hidden tabs, and for reduced-motion visitors)
- Data-driven projects section (SkillSync Frontend, AI Website Competition
  2026, Pollution Control Awareness Website, and this portfolio)
- Creative Studio: reel carousel and college documentary teaser, with
  lazy-loaded, off-screen-pausing video
- Working contact form with honest success/failure states (see below)
- Printable resume page at `/resume` (Print / Save as PDF)
- Light/dark theme with system-preference detection and persistence
- SEO: metadata, canonical URL, Open Graph/Twitter cards with a generated
  share image, `robots.txt`, sitemap, and Person structured data
- Accessibility: visible focus states, labelled controls, scoped carousel
  keyboard controls, reduced-motion support

## Tech stack

- [Next.js 15](https://nextjs.org/) (App Router) + React 19 + TypeScript
- [Three.js](https://threejs.org/) via React Three Fiber and drei
- [Framer Motion](https://www.framer.com/motion/) for animation
- [Lucide](https://lucide.dev/) icons
- Plain CSS in `src/app/globals.css` (no CSS framework)

## Getting started

```bash
npm install
cp .env.example .env.local   # then fill in values (see below)
npm run dev
```

Open <http://localhost:3000>.

## Scripts

| Command             | What it does                          |
| ------------------- | ------------------------------------- |
| `npm run dev`       | Start the development server          |
| `npm run build`     | Production build                      |
| `npm start`         | Serve the production build            |
| `npm run lint`      | ESLint                                |
| `npm run typecheck` | TypeScript check (`tsc --noEmit`)     |

CI (GitHub Actions) runs lint, typecheck and build on every push and pull
request. Dependabot checks npm and GitHub Actions dependencies weekly.

## Environment variables

Copy `.env.example` to `.env.local` for local development, and set the same
variables in your hosting provider for production. Never commit real
secrets.

| Variable               | Purpose                                                                 |
| ---------------------- | ----------------------------------------------------------------------- |
| `NEXT_PUBLIC_SITE_URL` | Public deployed URL, used for canonical/Open Graph URLs, `robots.txt` and the sitemap. Falls back to `http://localhost:3000` locally. |
| `RESEND_API_KEY`       | [Resend](https://resend.com) API key for contact-form email delivery.   |
| `CONTACT_TO_EMAIL`     | Inbox that receives contact-form messages.                              |
| `CONTACT_FROM_EMAIL`   | Verified Resend sender, e.g. `Portfolio <hello@your-domain.example>`.   |

### Contact form

`POST /api/contact` validates submissions server-side, includes a honeypot
spam field, and sends email through Resend when all three email variables
above are set. **If they are not set, the form does not pretend to work:**
the API returns a clear "not configured" error and the UI shows an honest
failure message with a direct `mailto:` fallback.

To enable it:

1. Create a Resend account and verify a sending domain (or use a verified
   sender address).
2. Set `RESEND_API_KEY`, `CONTACT_TO_EMAIL` and `CONTACT_FROM_EMAIL` in
   `.env.local` / your host's environment settings.
3. Restart/redeploy and send yourself a test message.

## Personalising content

Almost all content lives in one place: **`src/data/site.ts`** — name,
links, skills, projects, creative reels, documentary, journey and
education. Section components live in `src/components/`.

Project entries support `githubUrl` and `liveUrl`; a "Live demo" button is
only shown when a real `liveUrl` is set, so add deployed URLs there when
projects go live.

## Deployment

Any Next.js host works (for example Vercel or Netlify):

1. Import this repository.
2. Set the environment variables above — especially
   `NEXT_PUBLIC_SITE_URL` to the final production URL.
3. Deploy with the default build command (`npm run build`).

## A note on video size

The videos in `public/videos/` are large (roughly 80 MB in total, including
a ~42 MB documentary teaser). The site lazy-loads them and pauses them
off-screen, but for the best mobile experience you should still:

- compress reels to web-friendly sizes (ideally ~2–3 MB each), and
- trim the documentary teaser, or host heavy video externally
  (YouTube, Cloudinary, Mux, etc.) and link/embed from there.

Replace the files in `public/videos/` with compressed versions using the
same filenames, or update the `src` paths in `src/data/site.ts`.
