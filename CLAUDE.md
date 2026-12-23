@AGENTS.md

# Klein Wealth Management — Project Context

## About This Project

A from-scratch rebuild of klein-wealth.com to replace an existing Webflow site. The current site is functional but feels dated, and Webflow makes content updates (especially blog posts and YouTube embeds) more friction than they need to be. The new site lives entirely in code so Bryan can update it himself, learn modern web development, and build a publication-quality site that establishes credibility with prospects.

**Important:** klein-wealth.com is a live business website for Bryan's wealth management practice. As of Phase 10 (2026-05-15), the site runs on Next.js / Vercel / Sanity / Resend. The legacy Webflow project is unpublished and downgraded but kept in the workspace as a re-publish parachute. Treat any future DNS or production changes with the same caution as the original cutover.

## About the Developer

Bryan just shipped his first software project (Cape Launch Tracker, a PWA with push notifications, Upstash Redis, cron jobs, Vercel deploy). He's now familiar with Next.js, TypeScript, Tailwind, Vercel, and git basics. He's not a beginner anymore, but he's still learning — explain new concepts when they come up (CMS schemas, Resend setup, DNS cutover, etc.) rather than assuming knowledge.

He works from home as an independent CFP® professional. The site needs to communicate credibility to prospective clients.

## How to Communicate

- Plain English, no unexplained jargon
- Each phase produces something runnable and visible before moving on
- **Check in before starting each new phase — do not assume approval**
- When making a technical decision, briefly say why
- This is a production business site — be conservative about anything that could break SEO, lose leads, or affect compliance

## Project Goal

Replace klein-wealth.com with a modern editorial site that:
1. Establishes credibility for prospective clients
2. Lets Bryan publish blog posts and embed YouTube videos easily
3. Preserves all required compliance disclosures (CFP, ADV, privacy policy)
4. Lives entirely in code so updates happen via git or a CMS web UI — never Webflow again

## Sitemap

| Page | URL | Purpose |
|---|---|---|
| Home | `/` | Hero, value prop, fiduciary promise, recent insights teaser, CTA |
| About | `/about` (`/team` redirects) | Bryan's bio, team |
| What we do | `/services` | Process, services, deliverables |
| Insights | `/insights` | Blog posts AND embedded YouTube videos (inline, not separate page) |
| Contact | `/contact` | Contact form (Resend) |
| Disclosures | `/disclosures` | General disclosures, CFP |
| Form ADV | `/form-adv` | ADV PDFs (in `public/forms`) |
| Privacy | `/privacy-policy` | Website privacy policy |
| Schwab login | external link | Same as today, links to Schwab portal |

## Tech Stack

- **Framework:** Next.js 16 (App Router, TypeScript)
- **Styling:** Tailwind CSS v4 (uses `@theme inline` block in `app/globals.css`)
- **Typography:** Newsreader (headlines) + DM Sans (body) via `next/font/google`
- **CMS:** Sanity (free tier, hosted Studio for non-technical blog editing)
- **Contact form:** Resend (form submission → email to Bryan's inbox)
- **Hosting:** Vercel (free tier)
- **Source:** GitHub at `bryankklein/klein-wealth`
- **Production URL:** `https://www.klein-wealth.com` (apex 301-redirects to www; canonical is www)
- **Preview URLs:** Vercel auto-generates per-branch preview URLs on push

## Brand / Design System (2026 redesign, approved 2026-12-23)

Source files: `klein-wealth-enhancement/` (gitignored; page mockups, brand guide, large originals).

**Tagline:** *Your wealth. Your life.*

**Palette** (defined in `app/globals.css`)
- Midnight navy `#111E2E` (headings, primary buttons), slate `#587F9E`, champagne gold `#BDA36B` (fine rules)
- Warm ivory `#F8F6F0` (page background), soft linen `#EDE8DD` (alternate sections, footer), white
- Link text uses a darker slate, `#365D79`, so small text stays readable on ivory and linen

**Typography**
- Headlines: Newsreader, regular weight only
- Body / UI: DM Sans
- *(Tailwind utilities `font-serif` and `font-sans` are wired to these.)*

**Vibe:** modern editorial — magazine-like (think The Atlantic, The New Yorker). Restrained. Photography and typography do the talking. No glossy financial-services tropes.

**Photography:** tasteful stock from Unsplash / Pexels. Cinematic, slightly desaturated, "shot on film" aesthetic. Avoid clichés (no handshakes, no call-center headsets, no golden retrievers with grandparents). Prefer light through trees, books on a shelf, hands holding tea, water surfaces, weathered paper.

## Compliance Notes

**Registration:** KWM is state-registered, not SEC-registered. Never write that the firm is registered with, or files with, the SEC.

The current klein-wealth.com has CFP verification links and SEC ADV filings (2024 Firm ADV + Part 2 Brochures), privacy policy, and code of ethics references in the footer. **All of these must be preserved on the new site.** When Phase 8 (disclosures page) comes up, copy the exact text and links from the current footer rather than rewording — wealth management compliance language is regulated.

If Bryan wants to add or change disclosure language in the new build, he should run it past his compliance officer / CFP Board guidance first.

## Build Philosophy

- Build in small numbered phases — each phase must run and be visible before starting the next
- No over-engineering; keep things simple
- **Never write code until the plan for a phase is approved**
- Prefer straightforward solutions over clever ones
- Bryan does the deploys + GitHub pushes himself (he's earning the muscle memory)
- For a real production site, default to caution on anything that could affect SEO, leads, or compliance

## Phase Plan

**Rebuild complete — all phases shipped 2026-05-15.**

| Phase | Status | Ships |
|---|---|---|
| 0 | DONE | Decisions locked (palette, typography, sitemap, CMS, contact form) |
| 1 | DONE | Project scaffolded — homepage live on Vercel staging with brand design system applied |
| 2 | DONE | Visual mockups generated; homepage direction picked |
| 3 | DONE | Homepage built for real |
| 4 | DONE | Team page (Bryan's bio) |
| 5 | DONE | Services page |
| 6 | DONE | Sanity CMS set up; Insights blog system + sample posts (with embedded YouTube) |
| 7 | DONE | Contact form wired to Resend |
| 8 | DONE | Compliance / Disclosures page (CFP, ADV links, privacy policy ported) |
| 9 | DONE | Brand polish, logo, Client Login landing, side-by-side review |
| 10 | DONE | DNS cutover — klein-wealth.com on Vercel; Webflow unpublished + plan downgraded |

## 2026 Redesign Phases (branch `redesign`)

| Phase | Status | Ships |
|---|---|---|
| 1 | BUILT | Colors, fonts, logo, icons, sharing image, header, footer |
| 2 | BUILT | Homepage: compressed beach video (Canva, licensed) + still fallback, family photo, small Recent Insights |
| 3 | BUILT | Services; About at `/about` (redirect from `/team`) with Leah's bio, Fiduciary Promise, CFP trademark paragraph |
| 4 | BUILT | Insights: latest three from Sanity, "View all articles" expands on page; seven calculators (math and wording in `lib/calculators.ts`) |
| 5 | BUILT | Contact (keep Resend form + spam filter), Client Login. "Schedule a Meeting" opens `/contact` |
| 6 | BUILT | `/disclosures`, `/form-adv`, `/privacy-policy`: new layout, current approved wording verbatim |
| 7 | BUILT, AWAITING LAUNCH | Phone, speed, accessibility; SEO (`lib/seo.ts`) per Leah's 2026-12-23 email (titles, descriptions, canonicals, structured data, article author, audit report); Bryan launches |
