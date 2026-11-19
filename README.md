# Moss & Ink Tattoo Co. website

React + Vite single-page website for Moss & Ink Tattoo Co., 1203 AR-35 Ste 400, Benton, AR 72019.
Claymorphism design, scroll and load animations, photo lightbox, live open/closed status.

## Project structure

```
moss-and-ink/
├── public/            favicon.svg, og-image.png
├── src/
│   ├── assets/        optimized .webp photos and logo
│   ├── components/    Header, Hero, PhotoStrip, About, Services, Gallery, Visit, Footer, Reveal, StatusChip
│   ├── data/          businessInfo.js (all business facts), gallery.js (photos + alt text)
│   ├── hooks/         useOpenStatus.js
│   ├── utils/         hours.js (time formatting, open/closed logic)
│   ├── styles/        global.css (design tokens + clay surfaces)
│   ├── App.jsx
│   └── main.jsx
├── index.html         metadata + LocalBusiness (TattooParlor) JSON-LD
├── vite.config.js     adds canonical URL, sitemap.xml and robots.txt Sitemap line when VITE_SITE_URL is set
└── package.json
```

All business details (name, address, phone, hours, parking note) live in `src/data/businessInfo.js`.
The JSON-LD block and `<noscript>` text in `index.html` repeat the same facts, so update both if they change.

## Run locally

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # production build into dist/
npm run preview    # serve dist/ locally
```

## Deploy (Vercel or Cloudflare Pages)

Both use the same settings:

| Setting | Value |
| --- | --- |
| Framework preset | Vite |
| Install command | `npm install` |
| Build command | `npm run build` |
| Output directory | `dist` |
| Environment variable | `VITE_SITE_URL` = your real production origin, e.g. `https://your-real-domain.com` (https, no trailing path) |

There is only one page and no client-side router, so no rewrite rules are needed.

### Setting the production URL
Until `VITE_SITE_URL` is set, the build deliberately contains **no** canonical tag, sitemap, absolute `og:image` or JSON-LD `url`
(so no placeholder domain can leak). After you know the final URL, set the variable and redeploy. The build then adds:
canonical link, `og:url`, `og:image`, JSON-LD `url`/`image`, `sitemap.xml`, and the `Sitemap:` line in `robots.txt`.

### Test after deploying
1. Open the URL over HTTPS on a phone and a desktop; confirm it loads without sign-in.
2. Visit `/robots.txt` and `/sitemap.xml`.
3. Tap the Call and Get directions buttons, the menu, and a gallery photo (arrow keys and Esc work in the viewer).
4. Run the page through Google's Rich Results Test and PageSpeed Insights.

### Google Search Console
Add the deployed URL as a property, verify ownership (DNS or HTML tag), then submit `sitemap.xml`.
This helps Google discover the site but does not guarantee anything about Google Maps.

### Google Business Profile
Only the verified owner (or an authorized manager) should add this URL as the listing's website, in the Business Profile
editor. Google decides whether to accept it; nothing in this code can guarantee approval.

## Details to verify with the owner before publishing
- Authorization to publish the site as the official site, and to use the 12 tattoo photos and the neon logo (and permission from clients shown).
- Services copy: custom tattoos, name tattoos, color work, and piercings via a guest piercer "on select days" (taken from the opening-week post; confirm current offering).
- The parking note (Olive Garden lot / beside Subway) was in the opening-week post; confirm it still applies.
- Opening hours (copied from the Google listing).
- Whether to mention that the shop is Black-owned (the Google listing says it identifies as such) and whether to name artists, link Instagram/Facebook, or add an email address. None were added because none were supplied for the website.
- Price list and booking process: nothing is shown because none was supplied.

## Quality-assurance report

Performed:
- All source files bundle without errors using esbuild (JSX, imports, asset paths, CSS resolve).
- Open/closed logic unit-checked with Node across Central Time cases (open, after close, Monday, Friday late night).
- No example.com, localhost or placeholder text in source.
- Structured data matches visible content (name, address, phone, hours).

NOT performed (no network or browser in the build environment):
- `npm install` and `npm run build` with the real toolchain.
- Visual review in a browser, mobile layout test, console error check, keyboard walkthrough in a browser.
- Lighthouse / Core Web Vitals, deployed HTTPS and redirect checks, Search Console, Rich Results Test.

## Known limitations
- No contact form or online booking: none could work without a backend, so customers are asked to call.
- The neon logo was cropped to a circle to remove carousel arrows that came from the screenshot; supply the original logo file for best quality.
- Fonts (Fredoka, Figtree) are self-hosted through npm packages, so the first `npm install` needs internet access.
