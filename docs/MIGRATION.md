# WIRA Digital Studio — Next.js rebuild: inventory, plan and parity checklist

Source of truth: `github.com/zenithwira/WIRA` (Vite + React SPA) and the live site `wira-cyan.vercel.app`.
This project is a separate implementation. The original repo and live site are untouched; nothing here is deployed to the production domain.

## 1. Inventory of the original

**Routes** (client-side pathname router; `vercel.json` rewrites everything to `/`):
`/`, `/work`, `/capabilities`, `/pricing`, `/about`, `/contact`, `/legal` (+ aliases `/lab` → home `#lab`, `/terms`, `/privacy` → `/legal`).

**Home (original)**: opening animation · Hero "The Aperture" (Three.js iris + 3 hotspots) · statement + principles · selected work (all three full project features) · capabilities explorer · scroll story "Good design moves people." (Three.js trails) · "Try it" lab with 4 experiences · approach (5 steps) · CTA band.

**Capabilities (original)**: page header · six capability articles (Manufacturing Websites, Interactive Product Experiences, Digital Catalogues, B2B Enquiry Experiences, Corporate Websites, Custom Digital Experiences), each with visual, problem, what we build, example + link · CTA.

**Work (original)**: Meridian Athletic Works, FORZA Athletic Manufacturing, KORVEN (self-initiated concept; desktop view switcher + on-demand live phone iframe); live-site and Loom links.

**Other pages**: Pricing (3 packages, delivery 7/10/14 calendar days, delivery conditions, FAQ, comparison, process), About, Contact (mailto / WhatsApp enquiry composer with validation and copy-to-clipboard), Legal (Privacy + Terms).

**Experiences**: Garment Customizer (Meridian recreation), Football Studio (FORZA recreation), Digital Catalogue flipbook, Structure-to-Design reveal slider.

**Assets**: 15 images (webp/jpg), 5 woff2 fonts (Manrope variable, Playfair Display normal/italic, IBM Plex Mono 400/500), logo as exact SVG geometry.

**Root causes of the 28 mobile score**: one single-file bundle, whole site client-rendered (empty `<div id=root>`), Three.js and all customizers in the main module graph, images imported into JS unoptimised, every section's reveal/scroll logic hydrated on every route.

## 2. Architecture of the rebuild

| Concern | Decision |
|---|---|
| Routing | App Router, one static route per page. `/lab`, `/terms`, `/privacy` are permanent redirects (`next.config.ts`). |
| Rendering | All pages statically prerendered. Copy, pricing, legal, capabilities and work text are server components. |
| Client islands | Header menu, Intro, Reveal, hero stage, hero progress line, process rail, capabilities explorer, Story, KORVEN viewer, phone preview, enquiry form, the 4 experiences. |
| Three.js | Never in a route's initial script set. Hero scene imported when the browser is idle after hydration; Story scene when its section is within 120% of the viewport. Both scenes pause when off-screen / tab hidden and honour reduced motion. |
| Customizers | `LazyExperience` → `next/dynamic` (`ssr:false`) per experience; mounted within 350px of the viewport or on "Load the …". Placeholders reserve final height. |
| Images | `next/image` with static imports (intrinsic dimensions, no CLS), AVIF/WebP, per-use `sizes`, lazy by default. |
| Fonts | `next/font/local` (self-hosted, swap). Only the five existing files ship. |
| CSS | Tailwind v4; original tokens/utilities preserved; hero/story CSS loads with their components. |
| SEO | Per-page metadata (title, description, canonical, OG, Twitter), sitemap, robots, generated OG image, favicon, Organization JSON-LD. Base URL via `NEXT_PUBLIC_SITE_URL`. |
| Motion | transform/opacity only; one shared IntersectionObserver for reveals; reduced-motion honoured; no-JS fallback for reveals and intro. |

## 3. Structural changes (as requested)
- Home no longer embeds the lab or full project presentations: it has a work teaser (3 cards → `/work`) and the capabilities explorer with a CTA → `/capabilities`.
- The four experiences live at `/capabilities#experiences`, below the six retained capability articles.
- `/work` carries the complete Meridian / FORZA / KORVEN presentations. Meridian and FORZA gained an on-demand live mobile preview (iframe of their real site, loaded only on click). KORVEN is labelled a self-initiated concept, not a commission.
- Hero "Explore Our Work" now links to `/work`.

## 4. Feature-parity checklist
✔ = confirmed at build/HTML level (static prerender; every original string literal from Pricing, Legal, Pages, Home and data.ts found in the rendered output). ◐ = ported verbatim from the original source but not exercised in a real browser here (see §5).

- ✔ Brand: palette, fonts, logo geometry, tagline unchanged
- ✔ Navigation (desktop + mobile menu, `aria-current`, Escape closes, scroll lock) ◐ interaction
- ✔ Opening animation (CSS, in the static HTML, skipped for returning sessions, failsafe if JS fails) ◐ timing
- ◐ Hero aperture WebGL + hotspots
- ✔ Statement / principles, approach, CTA band, footer
- ✔ Capabilities: header, six articles (text, examples, links), CTA
- ◐ Garment Customizer · Football Studio · Digital Catalogue · Structure-to-Design (original components, lazy loaded)
- ✔ Work: Meridian, FORZA, KORVEN text, highlights, live and Loom links ◐ KORVEN switcher / phone iframe
- ✔ Pricing (unchanged, fully server-rendered)
- ✔ About, Legal (`/legal#privacy`, `/legal#terms`)
- ✔ Contact: the composer only prepares an email (`mailto:`) or opens WhatsApp; it never claims the enquiry was sent ◐ interaction
- ✔ Redirects `/lab`, `/terms`, `/privacy`; 404 page; sitemap; robots

## 5. Known limitations / not verified
- No graphical browser could run in the build sandbox (missing system libraries), so Lighthouse/PageSpeed, console/network inspection, screenshot comparison, WebGL and interaction tests **must be run on a preview deployment** before launch. Done here: production build, TypeScript, all routes return 200, redirects, Three.js absent from every route's initial script list.
- FORZA customizer/model files are the original minified-name code and carry `@ts-nocheck`; they were not refactored, to avoid behavioural drift.
- Live-site iframes (phone previews) depend on those sites allowing framing.
- Canonical/OG URLs default to `https://wira-cyan.vercel.app`; set `NEXT_PUBLIC_SITE_URL` for the real deployment domain.
