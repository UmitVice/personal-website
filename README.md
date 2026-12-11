# umitvice.com

Portfolio of Umithan Vice, Senior AI & Full Stack Engineer. Live at [www.umitvice.com](https://www.umitvice.com).

## Stack

| Concern | Choice |
|---|---|
| Framework | Next.js 16 (App Router, React Server Components, TypeScript) |
| Styling | Hand-written CSS on design tokens in `src/app/globals.css` (Tailwind only for preflight) |
| Fonts | Geist and Geist Mono via `next/font` |
| Icons | lucide-react |
| Client JavaScript | Two islands: the project rail and the language switcher |
| Package manager | Yarn 4 |

## Structure

```
cloudflare/
  worker.js                          Worker entry: redirects, then static assets
  routing.js                         Apex -> www and unprefixed URL -> /en or /tr
  routing.test.js                    Unit tests (node --test) with mocked requests
src/
  app/
    layout.tsx                       Pass-through root layout (global CSS, viewport)
    not-found.tsx                    Bilingual 404 shell (exported as 404.html)
    [locale]/layout.tsx              Document shell: <html lang>, header, footer
    [locale]/page.tsx                Home: hero, proof points, product and company rails,
                                     experience, capabilities, contact
    [locale]/projects/[slug]/        Case studies and their Open Graph images
    [locale]/opengraph-image.tsx     Home social card per locale
    robots.ts, sitemap.ts            Crawling and indexing (both locales, hreflang)
    globals.css, rail.css            Tokens, layout and component styles
  components/
    rail/                            Scroll-snap carousel island: dots, drag, keyboard
    language-switcher.tsx            TR | EN switch (client)
    case-study.tsx                   Case-study sections, stack and gallery
    product-slide.tsx, company-card.tsx, browser-frame.tsx, ...
  content/
    products/<slug>.ts               One file per product with `en` and `tr` copy
    company-projects.ts              Company projects in both languages
    profile/{en,tr}.ts               Hero copy, roles, skills, principles
    projects.ts                      Order of products and lookup helpers
  i18n/
    config.ts                        Locales, cookie name, path helpers
    dictionaries/{en,tr}.ts          Interface copy (headings, buttons, aria labels)
  lib/
    site.ts                          Canonical URL, name and contact constants
    seo.ts                           Page metadata, hreflang and JSON-LD builders
    og.tsx                           Shared Open Graph card renderer
```

Content changes happen in `src/content` and `src/i18n/dictionaries`; pages and metadata read from there.
Every content file carries both languages, so a fact is always changed in English and Turkish together.

## Languages

- Every page exists twice: `/en/...` and `/tr/...`. `<html lang>`, canonical URLs, `hreflang` alternates
  (plus `x-default` pointing at the unprefixed URL), Open Graph locale, JSON-LD `inLanguage` and the sitemap
  are all per locale.
- Unprefixed URLs (`/`, legacy `/projects/<slug>` and old Open Graph image URLs) are answered by the Worker
  with a `302` to the visitor's locale: the `locale` cookie wins, otherwise visitors from Turkey
  (`request.cf.country === "TR"`) get Turkish and everyone else English. The redirect is sent with
  `Cache-Control: private, no-store` and `Vary: Cookie, CF-IPCountry`, so no cache can serve one visitor's
  language to another.
- The TR | EN switch in the header opens the same page (and section) in the other language and stores the
  choice in the `locale` cookie for a year.
- The 404 page cannot know the visitor's language from the URL, so it shows both.
- Turkish copy is written for Turkish readers, not translated word for word. Job titles stay in English, as
  on the resume, and the name is written as on the rest of the site.

## Design notes

- Projects are browsed sideways. The rail uses native scroll snapping, so touch and trackpads scroll it
  natively and its content is server-rendered and scrollable without JavaScript. The client island adds
  pagination dots (one per slide; the active one is a pill, slides in view are darker), previous/next
  buttons, a position counter, mouse drag with a snap to the nearest slide, keyboard support (arrow keys,
  Home and End on the focused track; arrow keys on the dot group, which is a single tab stop) and
  screen-reader announcements. Jump chips name the products on wider screens; the dots replace them on
  phones.
- No autoplay, no scroll hijacking, and `prefers-reduced-motion` turns smooth scrolling and transitions off.
- Each page sets its own canonical URL, Open Graph data and JSON-LD (`ProfilePage` and `Person` on the home
  page; `SoftwareApplication`, `SoftwareSourceCode` when public, and breadcrumbs on case studies).
- Case-study facts come from the projects' own READMEs and status reports. Vexterion Commerce's repository
  is private, so it is never linked; the page says the source is available on request.

## Development

```bash
yarn install
yarn dev        # frees port 3000 if a stale dev server holds it, then starts Next.js; open /en or /tr
yarn typecheck
yarn test       # Worker routing tests (Node's built-in test runner)
yarn build      # static export into out/
yarn preview    # build, then serve out/ through the Worker locally (wrangler dev)
```

No environment variables are required. Every route is statically generated. `next dev` has no Worker in
front of it, so `/` is a 404 there; `yarn preview` shows the real redirects.

## Hosting

The static export is served by the Cloudflare Worker `umitvice` (Workers static assets, Free plan) on
`www.umitvice.com`; `cloudflare/worker.js` redirects the apex domain to `www` and unprefixed URLs to a
locale. `public/_headers` sets the content type of the extensionless Open Graph images and caching for
hashed assets. The `umitvice.com` DNS zone lives in the same Cloudflare account.

There are two environments, both deployed from this machine (`wrangler login` with access to the account):

| Environment | Worker | URL | Command |
|---|---|---|---|
| Dev | `umitvice-dev` | https://umitvice-dev.umitvice.workers.dev (workers.dev only, no custom domains) | `yarn deploy:dev` |
| Prod | `umitvice` | https://www.umitvice.com | `yarn deploy` |

Deploy to dev first, check it, then deploy prod. Run `yarn typecheck && yarn test && yarn build` before
either; the deploy scripts build again before uploading.

## Decisions

- **Locale in the path, chosen at the edge.** A static export cannot negotiate language per request, so the
  Worker does it once on unprefixed URLs and every real page has a stable, cacheable, indexable URL.
- **Cookie over country.** An explicit choice is respected everywhere; geolocation is only the default.
- **One file per product, both languages side by side.** Keeps translations in sync and files small.
- **Dots for every rail.** They show how many slides exist and where you are, which a progress bar did not.
- **No new dependencies.** i18n, dragging and the Worker tests use the platform (`Intl`, Pointer Events,
  `node:test`).
