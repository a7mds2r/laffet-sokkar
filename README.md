# لفة سكر — Laffet Sokkar

A one-page Arabic website for a home bakery in Egypt: the menu with prices, a photo gallery, opening hours and delivery notes, and ordering straight through WhatsApp.

**Live site:** https://laffet-sokkar.vercel.app

## Screenshots

The live site on a desktop and at a 390px phone width:

<table>
<tr>
<td width="70%"><img src="screenshots/desktop-home.webp" alt="The home page on a desktop: hero with the cinnamon rolls photo, Arabic navigation and the order button" width="100%"></td>
<td width="30%"><img src="screenshots/mobile-home.webp" alt="The same home page at a 390px phone width" width="100%"></td>
</tr>
<tr>
<td><em>Desktop: the hero, the order button and the start of the "why us" cards.</em></td>
<td><em>Phone: the same page, with the collapsed menu.</em></td>
</tr>
</table>

Taken from the live deployment at https://laffet-sokkar.vercel.app.

## Stack

- Plain HTML, CSS and JavaScript (ES modules). No framework, no build step, no dependencies.
- Cairo is self-hosted under `public/fonts` (one variable file per subset, preloaded), so the page makes no third-party requests; photos are local WebP files under `public/images`, with smaller variants for phones.
- Orders are `wa.me` links built from the number in `src/config/business.js`. There is no backend and no database.
- Hosted on Vercel as a static site. `vercel.json` sets the security headers and serves `404.html` with a real 404 status for unknown paths.

## Run it locally

The pages import ES modules, so serve them over HTTP instead of opening the files directly:

```bash
python3 -m http.server 8080
```

Then open http://localhost:8080. Nothing to install.

## Project layout

```
index.html              the page: hero, menu, about, gallery, reviews, contact
privacy.html            privacy page
404.html                not-found page served for unknown paths
styles.css              all styles; design tokens at the top
main.js                 renders the menu and gallery, wires the WhatsApp links and the mobile nav
products.js             the menu: product names, descriptions, prices and image paths
year.js                 writes the current year into the footer
src/config/business.js  business name, WhatsApp number, message templates
public/                 logo, icons, favicon and images
vercel.json             security headers and 404 routing
IMAGE-MANIFEST.md       where every photo came from and its licence
```

## Editing

- Menu and prices: the `PRODUCTS` array in `products.js`.
- Gallery: the `GALLERY` array in the same file.
- WhatsApp number: `whatsappNumber` in `src/config/business.js` (international format, no plus sign). Setting `whatsappEnabled` to false hides the ordering buttons and sends visitors to the contact section.
- Location, hours and delivery text: the `CONTACT` object in `main.js`.

The photos are illustrative stock images, not photos of the business. `IMAGE-MANIFEST.md` records the source and licence of each one.

## Deploy

The site is deployed on Vercel from this repository. Run `vercel --prod` from the project root to publish a new build.
