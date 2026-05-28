# B Rashmitha Chowdhary — Portfolio

Editorial-minimal single-page portfolio built with **Next.js**, **TypeScript**, **Tailwind CSS**, and **Framer Motion**. Optimised for Vercel deployment, SEO, and ATS-friendly semantic HTML.

## Development

```bash
npm install
cp .env.example .env.local
# Edit .env.local with your site URL and contact links
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Environment variables

| Variable | Description |
|----------|-------------|
| `NEXT_PUBLIC_SITE_URL` | Production URL (canonical, sitemap, Open Graph) |
| `NEXT_PUBLIC_EMAIL` | Mailto address for Contact |
| `NEXT_PUBLIC_LINKEDIN` | LinkedIn profile URL |
| `NEXT_PUBLIC_GITHUB` | GitHub profile URL |

## Deploy to Vercel

1. Push this repository to GitHub.
2. Go to [vercel.com/new](https://vercel.com/new) and import the repo.
3. Framework preset: **Next.js** (auto-detected).
4. Add the environment variables above in **Project Settings → Environment Variables**.
5. Deploy. Your site will be live at `*.vercel.app` (or your custom domain).

## Customisation

- **Copy & data:** [`lib/content.ts`](lib/content.ts)
- **Photos:** Replace placeholders in [`components/Hero.tsx`](components/Hero.tsx) with `next/image` and paths under `public/`.
- **Social preview:** Add `public/og.png` (1200×630) and reference it in `app/layout.tsx` metadata if desired.

## Scripts

- `npm run dev` — development server
- `npm run build` — production build
- `npm run start` — serve production build locally
- `npm run lint` — ESLint
