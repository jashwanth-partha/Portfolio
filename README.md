# Jashwanth — Portfolio

Personal portfolio of **Jashwanth**, a freelance full-stack developer and AI/ML
developer in Chennai, India. Black/white editorial design with scroll motion:
silhouette hero, Works '26 ring, full-screen project stage, periodic-table
Toolkit, and a client-facing services section (websites, e-commerce, web apps,
dashboards, APIs, AI/ML features, RAG chatbots, business automation).

Live work featured: [Cosmocartt](https://cosmocartt.in) ·
[MoveSync](https://movesync-five.vercel.app) ·
[Q-SWARM](https://github.com/jashwanth-partha/Q-swarm)

## Tech stack

- Next.js 15 (App Router) + React 19 + TypeScript
- `next/font` — Anton (display), Archivo (body), IBM Plex Mono (labels)
- `next/image` for optimized screenshots and portrait
- Lenis for inertia smooth scrolling (native fallback, reduced-motion safe)
- No CSS framework — hand-written editorial CSS in `app/globals.css`

## Run locally

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
npm run start    # serve the production build
```

## SEO

Built in, in `lib/site.ts` and `app/layout.tsx`:

- Title/description targeting full-stack developer, AI/ML developer, freelance
  web developer, e-commerce developer, RAG chatbot developer, Next.js/React
  developer — Chennai / India / hire intent, written naturally (no stuffing)
- Canonical URL, robots directives, `app/sitemap.ts`, `app/robots.ts`
- Open Graph + Twitter cards with a generated 1200×630 image
  (`app/opengraph-image.tsx`)
- JSON-LD structured data: `Person`, `ProfessionalService`, `WebSite`,
  and `CreativeWork` entries for Cosmocartt, MoveSync and Q-SWARM
- Semantic landmarks (`header` / `main` / `section` / `footer`), descriptive
  image alt text, favicon (`app/icon.svg`)

### Important: set your real URL

Canonical, sitemap and social URLs come from `NEXT_PUBLIC_SITE_URL`
(see `.env.example`). After deploying, set it to your actual domain, e.g.
`https://your-domain.com`, then redeploy. Then submit
`https://your-domain.com/sitemap.xml` in Google Search Console.

## Deploy

### GitHub

```bash
git init
git add .
git commit -m "Portfolio website"
git branch -M main
git remote add origin https://github.com/jashwanth-partha/Portfolio.git
git push -u origin main
```

(Use a fresh/empty repo, or replace the old Portfolio repo contents.)

### Vercel

1. Go to vercel.com → **Add New → Project** → import the GitHub repo.
2. Framework preset: **Next.js** (auto-detected). No build settings to change.
3. Add environment variable `NEXT_PUBLIC_SITE_URL` = your production URL
   (the `*.vercel.app` URL Vercel gives you, or your custom domain).
4. **Deploy.** Every push to `main` redeploys automatically.
5. Optional: add a custom domain in Project → Settings → Domains, update
   `NEXT_PUBLIC_SITE_URL` to match, and redeploy.

## Project structure

```
app/
  layout.tsx          fonts, metadata, JSON-LD
  page.tsx            section composition
  globals.css         full editorial design system + motion styles
  sitemap.ts          /sitemap.xml
  robots.ts           /robots.txt
  opengraph-image.tsx generated social preview image
  icon.svg            favicon
components/           Loader, SiteHeader, Hero, About, Manifesto,
                      FeaturedProjects, ProjectRibbon, WorksRing,
                      ProjectStage, Toolkit, Services, SiteFooter,
                      CaseOverlay, PortfolioEffects (all scroll motion)
lib/site.ts           site constants, SEO keywords, structured data
public/
  Jashwanth-Resume.pdf
  images/             silhouette, portrait, project screenshots
```

## Contact

- Email: jashwanthpartha123@gmail.com
- GitHub: https://github.com/jashwanth-partha
- LinkedIn: https://www.linkedin.com/in/jashwanth-parthasarathy-a20a82378
- Instagram: https://www.instagram.com/jashwanth_partha

Open to freelance projects, internships & hackathon teams.
