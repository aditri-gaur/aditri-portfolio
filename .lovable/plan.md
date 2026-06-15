
This is a large request that mixes quick wins (meta tags, schema, sitemap, robots) with significant architecture changes (splitting the single-page site into separate routes, adding a blog system). I'll do it in phases so the site stays shippable at each step.

## Phase 1 — On-page SEO foundations (this turn)

Stays on the current single-page architecture. No visual changes.

1. **Rich head metadata in `src/routes/index.tsx`**
   - Optimized title: "Aditri Gaur | AI-Powered Digital Creator | Websites, Presentations & AI Solutions"
   - Meta description targeting primary + local keywords
   - Keywords meta (low SEO value but harmless), author, robots
   - Full Open Graph set (title, description, url, type, image, site_name, locale)
   - Twitter Card (summary_large_image, title, description, image, creator)
   - Geo tags for Delhi, India (geo.region, geo.placename, geo.position)
   - Canonical → https://aditri-portfolio.lovable.app
   - Verification meta placeholders (Google, Bing, Clarity) commented for easy fill-in

2. **JSON-LD schema bundle** (added via `head().scripts`)
   - Person (Aditri Gaur, jobTitle, address in Delhi, sameAs LinkedIn/GitHub, knowsAbout)
   - Organization (brand)
   - WebSite (with SearchAction)
   - Service entries for each of the 11 services with `areaServed: India`
   - FAQPage with 5–6 Q&As (pricing, turnaround, services, location)
   - BreadcrumbList

3. **FAQ section** added to the page (visible content backing the FAQ schema — also helps AI search engines)

4. **Image SEO**
   - Descriptive alt text on hero + project images ("Professional PowerPoint Presentation Design by Aditri Gaur" style)
   - `loading="lazy"` + `decoding="async"` on non-LCP images
   - `fetchpriority="high"` preload for the LCP hero portrait

5. **`public/robots.txt`** — allow all + Sitemap directive
6. **`src/routes/sitemap[.]xml.ts`** — dynamic sitemap server route listing `/` (and reserved future routes once added)
7. **Semantic HTML pass** — confirm single H1, proper `<section>`/`<article>`, `aria-label`s on nav

## Phase 2 — Route split (next turn, on approval)

Convert anchor sections into real routes for indexability:
```
/             → home/landing (condensed)
/about
/services
/services/website-design
/services/presentation-design
/services/resume-writing
/services/logo-brand-kit
/portfolio
/contact
```
Each route gets unique title/description/OG, Service schema, BreadcrumbList, and internal links to related services + portfolio + contact.

## Phase 3 — Blog + analytics (later)

- `/blog` index + `/blog/$slug` dynamic route, MDX or markdown source
- Categories: AI Tools, Portfolio Tips, Resume Writing, Website Design, Canva Design, Student Productivity
- Article schema per post, blog sitemap entries
- Wire Google Analytics 4, Search Console, Microsoft Clarity (needs IDs from you)

## What I need from you to proceed

Confirm Phase 1 now. Two quick decisions:

1. **Route split (Phase 2):** OK to break the single page into multiple routes? This changes deep-linking behavior (anchor links on the home become real pages). Big SEO win but more files.
2. **Blog (Phase 3):** Static markdown files in the repo, or CMS-backed (would need Lovable Cloud)?

Reply "go" to ship Phase 1 immediately with the current single-page structure, or answer the two questions to scope all three phases.
