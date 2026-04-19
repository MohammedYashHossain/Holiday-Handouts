# Holiday Handouts — Website

Modern marketing site for **Holiday Handouts**, a student-founded New Jersey nonprofit focused on food, essentials, and joyful holiday support—with Rutgers roots and statewide community partnerships.

This project replaces the legacy Google Site with a **Next.js (App Router)** experience that is fast, accessible, mobile-first, and easy for non-engineers to maintain through structured content files.

## Tech stack

- **Next.js 16** (App Router, static generation by default for these pages)
- **TypeScript**
- **Tailwind CSS v4**
- **Framer Motion** (scroll reveals, hero motion, counters, menus)
- **Radix UI primitives** + small local “shadcn-style” UI components (`components/ui/*`)
- **Lucide React** (utility icons; Instagram/LinkedIn use local SVGs in `components/icons/brands.tsx` because Lucide removed many brand icons)

## Local setup

Requirements: **Node.js 20+** and **npm**.

```bash
npm install
npm run dev
```

Visit `http://localhost:3000`.

### Environment variables (optional)

Copy `.env.example` to `.env.local` and adjust values:

- `NEXT_PUBLIC_SITE_URL` — canonical site URL for metadata, `sitemap.xml`, and `robots.txt`
- `NEXT_PUBLIC_DONATION_URL` — overrides the donation link in `data/site.ts`
- `NEXT_PUBLIC_INSTAGRAM_REEL_PATH` — Instagram reel ID for the Community Voices embed
- `NEXT_PUBLIC_INSTAGRAM_REEL_URL` — permalink used for the “open reels” fallback button

## Content editing map (non-engineer friendly)

Most copy and structured content lives in `data/`:

| File | What to edit |
| --- | --- |
| `data/site.ts` | Organization name, tagline, email, Instagram, donation URL, partner summary |
| `data/navigation.ts` | Top navigation labels and routes |
| `data/programs.ts` | Program cards on the homepage |
| `data/stats.ts` | Animated stat numbers + labels |
| `data/team.ts` | Team members, roles, bios, optional `photoUrl` for `/public/team/...` |
| `data/timeline.ts` | Impact timeline events (date label, city, description, partners, recap links) |
| `data/gallery.ts` | Gallery images (prefer local files in `public/gallery/` for production) |
| `data/community-voices.ts` | Community Voices headlines, listening message, quotes, reel ID |
| `data/faqs.ts` | Donation + contact FAQs |

**Where to put assets**

- Team photos: `public/team/your-name.jpg` then set `photoUrl` on the member in `data/team.ts`
- Gallery photos: `public/gallery/...` then point `src` to `/gallery/...` in `data/gallery.ts`
- Brand lockups: add to `public/` and reference from components as needed

## Deploying to Vercel

1. Push this repository to GitHub (or GitLab/Bitbucket).
2. In Vercel, **Import Project** → select the repo → framework **Next.js** (auto-detected).
3. Set **Root Directory** to this folder if it lives inside a monorepo.
4. Add environment variables from `.env.example` (at minimum `NEXT_PUBLIC_SITE_URL` and `NEXT_PUBLIC_DONATION_URL`).
5. Deploy.

Production checklist:

- Replace placeholder **GoFundMe** / donation processor link (`data/site.ts` or `NEXT_PUBLIC_DONATION_URL`)
- Add your real **Instagram reel ID** for Community Voices (`NEXT_PUBLIC_INSTAGRAM_REEL_PATH`)
- Swap **gallery** entries from Unsplash placeholders to real event photography
- Upload **team headshots** (optional but recommended)
- Set `NEXT_PUBLIC_SITE_URL` to the production domain for accurate SEO + sitemap URLs

## Manual migration notes (Google Site → this site)

The following should be double-checked against the live Google Site and your Instagram because third-party pages can change:

- **Donation destination URL** — the Google Site “Donate” button pointed at a placeholder path; confirm the live **GoFundMe** (or other processor) and update `donationUrl`.
- **Exact mission geography** — the Google Site emphasized Newark; this redesign intentionally frames **New Jersey statewide** while staying faithful to your real event cities (Newark, Jersey City, etc.).
- **Gallery** — the Google Sites gallery route returned 404 during migration; replace placeholders with your real media.
- **Community Voices quotes** — currently written as representative community voice cards; replace with **verbatim verified quotes** if you want legal/PR strictness.
- **Tax/donation documentation language** — confirm your nonprofit status wording with whoever handles finance/compliance.

## Scripts

- `npm run dev` — local development server
- `npm run build` — production build
- `npm run start` — run the production build locally
- `npm run lint` — ESLint

## Information architecture (site map)

- `/` — Home (hero, intro, Project Pantree callout, programs, stats, Community Voices, CTAs, Instagram strip)
- `/about` — Mission & story
- `/team` — Team grid (data-driven)
- `/impact` — Timeline / milestones (data-driven)
- `/gallery` — Masonry gallery + lightbox (data-driven)
- `/get-involved` — Volunteer, donate, partner, sponsor, Instagram
- `/donate` — Donation messaging + FAQs + external donate button
- `/contact` — Mailto-powered contact form UI + direct links + FAQs

## License

Private project for Holiday Handouts unless you choose otherwise.
