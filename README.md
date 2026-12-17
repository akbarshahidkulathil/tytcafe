# TYT Cafe website

For publishing the downloaded website, start with `START-HERE.md`.

For the all-in-one `TYT-Cafe-GitHub-Upload.zip` package, use its root README
or `GITHUB-UPLOAD.md`: the compiled site publishes directly from `main` and
`/(root)`, with no build workflow required. This source project's workflow
is provided separately for developers who prefer automatic rebuilds.

A fast, single-page cafe website for **TYT Cafe, Kottapuram, Kondotty, Kerala**.
Built with React 19, Vite, and Tailwind CSS. There is no backend — everything runs
in the visitor's browser, and orders are handed off to WhatsApp or a phone call.

## Run locally

```bash
npm ci
npm run dev
```

Open the URL Vite prints (usually `http://localhost:5173`).

## Production build

```bash
npm run build -- --base=./
npm run preview
```

The deployable site is generated in `dist/`.

## What works

| Feature | How it works |
| --- | --- |
| **Menu** | 90 items across 17 categories, stored in `src/data/menu.ts`. Prices can be edited there. |
| **Search & filters** | Client-side filtering by category and text. Header search jumps to the menu and focuses the search box. |
| **Tray / order** | Cart state lives in React and persists in `localStorage`. "Order on WhatsApp" always opens `https://walink.me/3866w2`; "Copy order" copies the itemised tray summary so the guest can paste it into the chat. No payment is collected. |
| **Quick access** | Menu, call, Google Maps, and Instagram links in the hero strip and a persistent mobile bar. |
| **Opening hours** | Daily **4:00 pm – 2:00 am** from `cafe.hours`. Live open/closed status is calculated in India Standard Time and correctly handles closing after midnight. |
| **Google Maps** | Every Maps CTA opens `https://share.google/F4ElyYpBJcY8qoZvm`. The illustrated preview stays local and loads an embedded map only after a click. |
| **Copy address** | Uses the browser Clipboard API. |
| **Delivery QR** | Generated in the browser from the cafe phone number with the `qrcode` package. |
| **Instagram** | All Instagram buttons link to `https://www.instagram.com/tyt_cafe_/`. The gallery is local imagery, not a live feed. |
| **Newsletter form** | Front-end demo only. It currently shows a success state but does not submit anywhere. |

### Updating the basics

- **Hours:** `cafe.hours` in `src/data/menu.ts`
- **Phone:** `phoneDisplay` and `phoneHref` in `src/data/menu.ts`
- **WhatsApp:** `cafe.whatsappUrl` (currently `https://walink.me/3866w2`)
- **Address and Maps links:** `cafe.address`, `cafe.mapsUrl`, `cafe.directionsUrl`, `cafe.mapEmbedUrl`
- **Instagram:** `cafe.instagram` (currently `https://www.instagram.com/tyt_cafe_/`)
- **Services:** `cafe.services`
- **Menu and prices:** `menuSections` in `src/data/menu.ts`
- **Photos:** replace files in `public/images/` using the same filenames

## Photos in the published single file

The live GitHub Pages site is the compiled `index.html` at the repository root.
It must not fetch photos from a URL: a Pages *project* site is served from
`https://USERNAME.github.io/REPOSITORY/`, where an absolute `/images/...` path
resolves to `https://USERNAME.github.io/images/...` and 404s. That is exactly
what broke every photo on the live site.

Photos are embedded in that file as data URIs and resolved through
`globalThis.__TYT_EMBEDDED_ASSETS__`:

```bash
python3 scripts/embed-images.py          # embed public/images/*.jpg into index.html
python3 scripts/embed-images.py --check  # verify every photo reference is embedded
```

Run it after replacing a photo, then commit `index.html` together with
`public/images/`. The embedded copy is downscaled to its display size (1100 px
for the hero and story photos, 800 px elsewhere); the full-resolution originals
in `public/images/` are never modified. `vite.config.ts` also sets `base: "./"`,
so `npm run build -- --base=./` now emits relative URLs rather than absolute
ones.

## Free hosting on GitHub Pages

This repository includes `.github/workflows/deploy.yml`. The workflow builds the
site with a relative base path, so it works at both:

- `https://USERNAME.github.io/REPOSITORY/`
- `https://yourdomain.com/`

### First deployment

1. Create a **public** GitHub repository (free GitHub accounts can publish Pages
   from public repositories).
2. Push this project to the `main` branch. Do **not** commit `node_modules/` or `dist/`.
3. In the repository, open **Settings → Pages**.
4. Under **Build and deployment → Source**, choose **GitHub Actions**.
5. Go to **Actions** and run **Deploy TYT Cafe to GitHub Pages** (or push a commit).
6. When it finishes, the site URL appears in the workflow summary and under
   **Settings → Pages**.

Every push to `main` redeploys automatically. HTTPS is included for free.

### Notes

- The site uses Google Fonts from a CDN, so visitors need an internet connection.
- No environment variables, servers, or database are required.
- If you later add client-side routes, configure a `404.html` fallback for Pages.
- Free alternatives that also work with this `dist/` output: Netlify, Vercel,
  Cloudflare Pages.

## Downloads in the Preview

Open Download Website in the navigation to visit `#download`. Select Prepare HTML
file or Prepare complete ZIP, wait for local assembly, then use the Save button.
Both files are generated from source modules already bundled with the app.
There are no HTTP requests to `/downloads`, no manifest endpoint, and no external
download page. The download controls are removed from the published cafe site.

The HTML contains the complete site, all nine photos, the logo, embedded fonts and
licenses, CSS, JavaScript, and an archive of the editable source. The ZIP contains
that self-contained `index.html`, a README, favicon, `.nojekyll`, and the original
project in `editable-source/`.

## Regenerate the Bundled Files

Run `python3 scripts/package-github.py` from the source project. It first builds the
cafe with preview downloads disabled, then writes a compressed export into
`src/generated/website-export/`. Those TypeScript data modules must stay included
in this preview project: they are compiled into the application, not served from
public download URLs. Build the preview again after generating them.

Local copies are written to `.website-exports/index.html` and
`.website-exports/TYT-Cafe-GitHub-Upload.zip`. This output folder is not a website
route. Font files and Open Font Licenses are cached in `.export-cache/`.

The editable source inside an export includes small generated-module stubs rather
than a copy of its own archive, preventing recursive packages. It builds and runs
the cafe normally. Run the packaging script to regenerate its owner-only download
bundle if needed. `VITE_ENABLE_EXPORT_DOWNLOAD=false` explicitly disables all
preview export controls and lets the production build omit the bundled payload.

`src/utils/websiteArchive.mjs` is shared by the browser and Node exporter so the ZIP
contents and checksums are identical across devices and time zones.
