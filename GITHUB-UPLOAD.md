# TYT Cafe: Upload This Website to GitHub

This package contains the finished website AND the complete editable project.
No terminal, build command, or GitHub Actions setup is needed to publish it.

## Simplest Option: Upload One HTML File

On the preview Downloads page, select Prepare HTML file, then Save index.html.
This version embeds
all nine images, the logo, fonts, styling, and JavaScript in one HTML file.
It also archives the complete editable source inside an inert JSON script
with the ID `tyt-editable-source`.

Download that file, keep its name as `index.html`, and upload it directly to
the root of your public GitHub repository. Enable Settings > Pages > Deploy
from a branch > main > /(root). No ZIP extraction or other files are needed.

This version renders without fetching images or fonts from another server.
WhatsApp, Instagram, and the optional interactive Google Map still need an
internet connection when you open them.

The instructions below describe the alternative multi-file ZIP package.

## Publish Your Website

1. On the Downloads page, select Prepare complete ZIP, wait for preparation,
   then select Save ZIP to your device. Extract `TYT-Cafe-GitHub-Upload.zip` on your computer.
2. Create a public GitHub repository named `tyt-cafe`.
3. Choose Add file > Upload files.
4. Upload ALL the extracted contents, including `index.html`, `favicon.svg`,
   `.nojekyll`, `README.md`, and `editable-source/`.
5. Commit the upload to the `main` branch.
6. Open Settings > Pages.
7. Set Source to Deploy from a branch, choose `main` and `/(root)`, then Save.
8. GitHub will show your website address under Settings > Pages after publishing.
   It will normally be `https://YOUR-USERNAME.github.io/tyt-cafe/`.

IMPORTANT: GitHub does not unpack uploaded ZIP files. Extract the ZIP first,
then upload its contents. The finished `index.html` must be at the repository
root, not inside an extra folder. The published HTML embeds its images; original
photos are also preserved in `editable-source/public/images/`.

If your browser hides `.nojekyll`, show hidden files before uploading it.
Do not change Pages to GitHub Actions for this ready-to-upload package.

## What You Get

- The finished responsive website, with all current menu items and prices.
- Current vector logo artwork, favicon, and all nine local food/cafe images.
- Search, category filters, saved order tray, and copy-order function.
- WhatsApp: https://walink.me/3866w2
- Maps: https://share.google/F4ElyYpBJcY8qoZvm
- Instagram: https://www.instagram.com/tyt_cafe_/
- Daily hours: 4:00 pm to 2:00 am.
- Complete React, TypeScript, Vite, and Tailwind source in `editable-source/`.
- Dependency lockfile and the optional source-project deployment workflow.

The download toolbar from the website preview is NOT displayed in your
published cafe website.

## Files and Folders

- `index.html`: the compiled website. Publish this file at your repository root.
- `editable-source/public/images/`: all original website images for future edits.
- `favicon.svg`: the browser icon.
- `.nojekyll`: tells GitHub Pages to publish the files as a plain static site.
- `editable-source/`: the complete editable website project and developer guides.

## Future Changes

If you want to edit the React project, install Node.js 22 LTS, open
`editable-source/`, and run `npm ci`, then `npm run dev`.

Menu, prices, contact links, and hours are in
`editable-source/src/data/menu.ts`.

After making changes, run `python3 scripts/package-github.py` from
`editable-source/`. Replace the published root `index.html` with the newly
generated `.website-exports/index.html`. Keep your editable source in the
repository for future changes. Editing source alone does not update the compiled
root website. An ordinary `npm run build -- --base=./` is also supported, but that
produces a multi-file `dist/` build: upload its images folder along with index.html.

Alternatively, move the contents of `editable-source/` to the root of a separate
repository and use its GitHub Actions workflow. Follow its README for that
source-project publishing method instead of the steps above.

## Practical Notes

- The newsletter form is a front-end demonstration; it does not subscribe users.
- The Instagram gallery uses local images; it is not a live feed.
- Orders are sent by the guest through WhatsApp, not stored on a backend.
- Call buttons dial 9400 24 24 35. The supplied WhatsApp link routes to
  +91 81388 82435. These destinations have been kept separate as supplied.
- The published single-file site embeds fonts and photos. Maps, Instagram, and
  WhatsApp still need an internet connection when opened.
- The preview's file preparation does not depend on any public download URL.
- `node_modules/`, private environment files, and temporary downloads are not
  included. Dependencies are reinstalled from the included lockfile with `npm ci`.