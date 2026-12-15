# Rtn. P. Prasad: portfolio website

A single-page, premium portfolio for **Rtn. P. Prasad**, Founder & Chairman of the i5 Group of Companies.
Everything lives on one scrolling page: hero, founder story, Vision 2045, the three companies, signature projects, Hall of Honours, journey timeline, videos, testimonials and contact.

Two complete looks, dark ("night at the gala") and light ("morning on site"), are switched by pulling the cord hanging in the top-right corner.
The motion language follows the `theme_changing_portfolio` reference: loader, giant name behind a cut-out portrait, pull-cord theme switch with a circular reveal, smooth scrolling, magnetic buttons and a custom cursor.

## Sections and where they live

| Section | File | Signature motion |
| --- | --- | --- |
| Loader | `src/components/Loader.tsx` | i5 logo draws itself while the Kural is typed out (about 2 s), then the page opens from the centre like a portal |
| Auto-scroll | `src/components/AutoScroll.tsx` | glides the page down at ~60 px/s; any scroll, tap or key takes over and it resumes 4 s later; switch above the WhatsApp button |
| Hero | `src/components/sections/Hero.tsx` | letter-by-letter name, portrait reveal + 3D tilt, drawn arch, cursor-lit blueprint grid |
| Founder | `src/components/sections/About.tsx` | red-carpet film (`public/media/prasad-walk.mp4`, plays only on screen), scroll-read paragraph, counters, velocity marquee |
| Vision 2045 | `src/components/sections/Vision.tsx` | pinned, ink-fill headline and timeline rail |
| Ventures | `src/components/sections/Ventures.tsx` | i5 mark branching to the eight group companies (`src/data/ventures.ts`); each tile links to that company's website, if it has one |
| Projects | `src/components/sections/Projects.tsx` | pinned horizontal scroll, detail drawer |
| Hall of Honours | `src/components/sections/Honours.tsx`, `AwardShowcase.tsx` | pinned 3D stage of the award pieces (trophy, certificates, plaque), then the parallax wall of ceremony photos and the award list |
| Journey | `src/components/sections/Journey.tsx` | scroll-drawn timeline |
| Spotlight | `src/components/sections/Spotlight.tsx` | featured film, animated category tabs |
| Voices / Contact | `Voices.tsx`, `Contact.tsx` | dual marquees, magnetic call button |

## Photos supplied for this version

They are in `public/media/` as WebP (converted and resized from the originals).
`prasad-portrait.webp` and `prasad-standing.webp` are transparent cut-outs of the two studio portraits.
Award photos are wired into `src/data/awards.ts` (via `local()`). The trophies, certificates and plaques shown on the awards stage are listed in `showcase` in the same file (`public/media/award-*.webp`).

The previous multi-page version is kept, untouched, in `legacy/multipage-src/` (not built).

---

## Run it

Needs Node 18 or newer.

```bash
npm install
npm run dev          # http://localhost:5173
```

| Command | What it does |
| --- | --- |
| `npm run dev` | Development server with hot reload |
| `npm run build` | Type-checks, builds to `dist/` and writes `dist/sitemap.xml` and `dist/robots.txt` from the data |
| `npm run preview` | Serves the production build locally |
| `npm run check:links` | Requests every external URL and YouTube video the site uses and reports broken ones |
| `npm run assets:fetch` | Downloads the official photos into `public/assets/` for self-hosting (see below) |

## Deploy to Hostinger (live at i5prasad.com)

`npm run build` writes everything Hostinger needs into `dist/`: the site, `.htaccess` (routing, caching,
security headers) and `api/investor-enquiry.php`, the PHP twin of `server/investorEnquiry.ts`, which
validates against `api/enquiry-options.json` generated from `src/lib/investor/enquiry.ts`.
The PHP sources live in `hostinger/`.

1. **Files.** Either upload the contents of `dist/` into `public_html`, or let GitHub do it:
   `.github/workflows/hostinger.yml` builds every push to `main` into the `hostinger` branch;
   in hPanel → Advanced → Git, deploy branch `hostinger` into `public_html` and turn on auto deployment.
2. **Enquiry settings.** Copy `hostinger/i5-enquiry-config.example.php` to `i5-enquiry-config.php`, fill in
   the Resend key and recipients, and upload it one folder *above* `public_html`
   (`domains/i5prasad.com/i5-enquiry-config.php`). It is gitignored; never commit it.
3. Turn on hPanel → Security → SSL → Force HTTPS.

## Deploy to Cloudflare Pages (previous host)

1. Push this folder to a GitHub repository.
2. In Cloudflare, go to **Workers & Pages → Create → Pages → Connect to Git** and pick the repository.
3. Build settings:
   - Framework preset: **None** (or Vite)
   - Build command: `npm run build`
   - Build output directory: `dist`
   - Environment variable: `NODE_VERSION` = `20`
4. Once you know the final address, set it in **two** places and redeploy:
   - `site.url` in `src/data/company.ts`, used for canonical links, Open Graph tags, the sitemap and robots.txt;
   - the canonical, `og:url` and JSON-LD `url` / `@id` values in `index.html`.

   For a one-off build you can override the sitemap address with a `SITE_URL` environment variable.
   The site currently assumes `https://i5prasad.com`.

Client-side routes work without a `_redirects` file, because Cloudflare Pages serves `index.html` for unknown paths in a single-page app.
`public/_headers` sets security headers and long caching for `/assets/*`.

## Where the content lives

Every piece of text, image, video and link is in `src/data/`. Pages contain no facts of their own.

| File | Contents |
| --- | --- |
| `company.ts` | Name, tagline, contact numbers, offices and maps, social links, stats, vision/mission, milestones, `SOURCES` |
| `divisions.ts` | The three companies: services, facts, images, links |
| `leadership.ts` | Prasad's profile, milestones, vision and message video; i5 Builders leadership |
| `projects.ts` | Ongoing, upcoming and completed projects, completed archive and photos |
| `awards.ts` | Awards with photos, videos and sources |
| `testimonials.ts` | Customer testimonials quoted word for word from the official sites, plus testimonial videos |
| `media.ts` | Video library and photo gallery |
| `nav.ts` | Navigation |

Rules the data follows:

- **Stats:** each has `verified: true | false`. Only verified stats render.
  To show "years", "projects" or "customers", answer conflicts C2, C3 and C5 in the report, set the agreed value, and set `verified: true`.
- **Mission / vision:** `statements` (rendered) quotes the MD profile.
  `draftStatements` is **not rendered**; it waits for approval.
- **Prices and conflicting plot sizes** are deliberately left out (conflicts C7 and C8).
  Each project links to its official page.
- **Socials:** only accounts linked from i5housing.com or i5builders.in are listed.
  No X/Twitter account could be verified.

## Images

Photos load from `i5housing.com` and `i5builders.in`, the company's own sites, through the `H()` and `B()` helpers in `company.ts`.
To self-host them once the company confirms usage rights:

```bash
npm run assets:fetch                         # saves files to public/assets/i5housing and public/assets/i5builders
VITE_SELF_HOST_ASSETS=true npm run build     # on Cloudflare: add VITE_SELF_HOST_ASSETS=true as an environment variable
```

`node scripts/fetch-assets.mjs --dry` lists the files without downloading them.
Because `/assets/*` is cached for a year, give a replaced photo a new file name.

YouTube videos play through `youtube-nocookie.com` and only load when someone presses play.

## Contact form

The form validates input, then opens **WhatsApp** (+91 99621 67778) or the visitor's **email app** (prasad.i5housing@gmail.com) with the message filled in.
Nothing is sent to or stored on a server.
To collect enquiries directly, connect a form service or a Cloudflare Pages Function in `src/pages/Contact.tsx`; this is open question 8 in the report.

## Investor Relations page

`/investors/` (also reachable at `/investor-relations`) is a separate, lazy-loaded page that uses the i5 Groups brand: Manrope and Playfair Display, maroon `#A6192E` / `#641C2B`, ivory `#F3EDE4`.
Its content is in `src/data/investors.ts` and its components in `src/components/investors/`.
`npm run build` writes `dist/investors/index.html` with its own title, description, canonical link and JSON-LD, and adds the page to the sitemap.

Rules the page follows:

- Only verified stats are shown, the same rule as the portfolio.
- Vision 2035 and 2045 are described as ambitions. The page makes no promise of returns and does not say an offer is open.
- The disclosure library shows a category only once it holds a real document, so nothing appears until documents are added to `disclosures` in `investors.ts`.

### Enquiry form and API

The form posts JSON to `POST /api/investor-enquiry`, a Cloudflare Pages Function in `functions/api/investor-enquiry.ts` that calls `server/investorEnquiry.ts`.
The browser and the server use the same validation rules, from `src/lib/investor/enquiry.ts`.
The handshake animation completes only after the server confirms receipt. If delivery fails, the hands pull apart and the visitor's entries stay in the form.
Nothing is stored in the browser.

Set these in **Cloudflare → Pages → Settings → Variables and secrets**. See `.env.example` for the full list.

| Variable | Needed | Purpose |
| --- | --- | --- |
| `RESEND_API_KEY`, `IR_NOTIFY_TO`, `IR_NOTIFY_FROM` | One delivery method | Emails each enquiry through Resend. The sender domain must be verified in Resend. |
| `IR_WEBHOOK_URL`, `IR_WEBHOOK_SECRET` | One delivery method | Posts each enquiry to a CRM or automation webhook. The secret is sent in the `X-Webhook-Secret` header so the receiver can reject other callers. |
| `VITE_TURNSTILE_SITE_KEY`, `TURNSTILE_SECRET_KEY` | Optional | Cloudflare Turnstile bot check |
| `IR_ALLOWED_ORIGINS` | Optional | Extra allowed origins, comma-separated. The site's own origin is always allowed. |

Until either Resend or the webhook is configured, the API returns `503`, and the form says online enquiries are not yet available and gives the email address and phone number instead.
Spam protection without Turnstile: a hidden honeypot field, a minimum time to fill in the form, an origin check, a 16 KB body limit, and a JSON-only content type.

For local testing, put `IR_DEV_LOG=true` in `.env.local`. `npm run dev` then accepts enquiries and prints them to the terminal without sending anything.

## QA done

- `tsc -b` and `npm run build` pass. `npm run check:links` passes: 240 URLs, including 34 YouTube videos.
- Every route checked on desktop (1366 px) and mobile (375 px): one `<h1>` each, no broken images, no sideways scrolling.
  Routes: `/`, `/about` (his profile; `/leadership` redirects here), `/companies`, `/projects`, a project page, `/awards`, `/testimonials`, `/media`, `/contact` and 404.
- Project filters (status and category, kept in the URL), video modal, photo lightbox, mobile menu (Esc closes; page scroll locked while open), and contact form validation with WhatsApp and email hand-off.
- With `prefers-reduced-motion`, the intro is cut to 0.3 s and the grain, shimmer and marquee stop.
  The custom cursor, magnetic and tilt effects, particles and smooth scrolling turn off, and counters show their final value.
- Not verified here: the timing of page transitions under real clicking.
  The test browser was throttled to about one frame per second, so check page-to-page navigation by hand once in a normal browser.
