# Your TYT Cafe Website

This is the complete, editable website, including the photos, logo artwork,
menu, contact links, and GitHub Pages deployment workflow.

## Recommended: Upload One File

1. Open Download Website in the web preview.
2. Select Prepare HTML file, wait for assembly, then select Save index.html.
3. Create a public GitHub repository named `tyt-cafe` and upload index.html to its root.
4. Open Settings > Pages > Deploy from a branch.
5. Select `main` and `/(root)`, then save.

Everything needed to render the website is embedded in that HTML file. No
installation, image folders, ZIP extraction, or build workflow is required.

## Full Editable Project

Select Prepare complete ZIP, wait, then Save ZIP to your device. Extract the ZIP
and upload all extracted contents to your repository. Publish using the same
`main` and `/(root)` Pages settings. Do not upload just the ZIP itself.

The finished index.html is at the ZIP root; complete source is in editable-source/.
The preview builds these files locally from bundled data and does not request a
separate downloads page or manifest URL.

Developers who want automatic source builds can instead move editable-source/
contents into a separate repository root and follow README.md's GitHub Actions
instructions. Do not mix this source-build method with direct compiled-file publishing.

## What Is Included

- Menu search, categories, prices, and an order tray saved on the visitor's device.
- Copy-order button and WhatsApp link: https://walink.me/3866w2
- Maps link: https://share.google/F4ElyYpBJcY8qoZvm
- Instagram link: https://www.instagram.com/tyt_cafe_/
- Daily opening hours: 4:00 pm to 2:00 am, with an overnight open/closed indicator.
- Responsive mobile quick-access navigation.
- All local images and the current vector logo artwork.

## Before Publishing

- Phone calls currently go to 9400 24 24 35. The supplied WhatsApp link routes
  to +91 81388 82435. These have intentionally been kept separate.
- The newsletter form is a front-end demonstration. It does not subscribe
  visitors to a mailing list.
- The Instagram gallery uses local photos; it is not a live Instagram feed.
- There is no backend, online payment processing, or automatic order receipt.
  Guests open WhatsApp and send their order themselves.

## Editing the Website

- Menu, prices, contact links, opening hours: `src/data/menu.ts`
- Logo: `src/components/Logo.tsx` and `public/favicon.svg`
- Photos: `public/images/`
- Full setup details: `README.md`

To edit locally, install Node.js 22 LTS, then run `npm ci` and `npm run dev`.
To rebuild for static hosting, run `npm run build -- --base=./`.

Dependencies, temporary files, and the `node_modules` folder are deliberately
excluded from the download. `npm ci` installs dependencies using the included
lockfile. GitHub Actions does this automatically when deploying.