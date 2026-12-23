# Laffet Sokkar

A responsive, Arabic-language website for a homemade cinnamon roll business. Visitors can browse the menu, view bakery photos, and order through WhatsApp.

**Live website:** [https://lafet-sokar.vercel.app/](https://lafet-sokar.vercel.app/)

![Illustrative cinnamon roll photography](public/images/hero-cinnamon-rolls.webp)

## Website Preview

### Desktop

![Desktop homepage](screenshots/desktop-1440-hero.png)

[View the full desktop page](screenshots/desktop-1440-full.png)

### Mobile and Tablet

| Mobile | Tablet |
| --- | --- |
| ![Mobile layout at 390 pixels](screenshots/mobile-390-full.png) | ![Tablet layout at 768 pixels](screenshots/tablet-768-full.png) |

## Features

- Arabic right-to-left layout that adapts to different screen sizes.
- Navigation to the menu, brand information, gallery, and contact sections.
- Product cards with photos, descriptions, prices, and WhatsApp ordering links.
- A photo gallery and contact information covering location, opening hours, and delivery.
- A mobile navigation menu and floating WhatsApp button.
- A customer reviews section that displays a placeholder until reviews are available.

## Menu

| Photo | Product | Listed Price |
| --- | --- | --- |
| ![Classic cinnamon roll](public/images/menu-classic-480.webp) | Classic Cinnamon Roll | EGP 45 |
| ![Cream-topped cinnamon roll](public/images/menu-cream-480.webp) | Cream Cinnamon Roll | EGP 55 |
| ![Chocolate cinnamon roll](public/images/menu-chocolate-480.webp) | Chocolate Cinnamon Roll | EGP 65 |
| ![Caramel-topped cinnamon roll](public/images/menu-lotus-480.webp) | Lotus Cinnamon Roll | EGP 75 |
| ![Assorted cinnamon rolls](public/images/menu-box-480.webp) | Sharing Box | EGP 180 |

The photos are illustrative stock images and may differ from the actual products. See the [image manifest](IMAGE-MANIFEST.md) for sources, photographer credits, and licenses.

## Run Locally

The site uses HTML, CSS, and JavaScript ES modules. Start a local server from the project directory so module imports work correctly.

Using Python

```bash
python -m http.server 8080
```

Open [http://localhost:8080](http://localhost:8080). Press Ctrl+C in the terminal to stop the server.

Alternatively, using Node.js

```bash
npx serve .
```

Open the address printed in the terminal. No build step is required.

## Project Structure

| File or Directory | Purpose |
| --- | --- |
| [index.html](index.html) | Page structure, sections, and metadata. |
| [styles.css](styles.css) | Colors, typography, and responsive layouts. |
| [main.js](main.js) | Renders the menu and gallery, connects WhatsApp links, and controls mobile navigation and contact details. |
| [products.js](products.js) | Product names, descriptions, prices, image paths, and gallery data. |
| [src/config/business.js](src/config/business.js) | Business name, WhatsApp number, messages, and the WhatsApp enable setting. |
| [public/images](public/images) | Local bakery photos, smaller image variants, and the social sharing image. |
| [public](public) | Logo and site icons. |
| [screenshots](screenshots) | Website previews at desktop, tablet, and mobile sizes. |
| [IMAGE-MANIFEST.md](IMAGE-MANIFEST.md) | Image credits, licenses, and replacement guidance. |
| [vercel.json](vercel.json) | Vercel deployment configuration. |

## Customize the Site

### Products and Prices

Edit the `PRODUCTS` array in `products.js`. Each product has an `id`, `name`, `desc`, `price`, image paths `img` and `img480`, and alternative text `alt`. Prices are displayed in Egyptian pounds.

### Gallery Images

Edit the `GALLERY` array in the same file. Each entry has a `src` path and an `alt` description. Add new images to `public/images` and update the image manifest with their source details.

### WhatsApp

In `src/config/business.js`, set `whatsappNumber` to the international number without the plus sign and update `whatsappDisplay` for the number shown to visitors. The `whatsappEnabled` setting controls ordering links. The site builds `wa.me` links and encodes Arabic messages automatically. When disabled, the floating button is hidden and order links lead to the contact section.

### Contact Details and Styling

Edit the `CONTACT` object in `main.js` to change the area, opening hours, and delivery information. Update the CSS variables at the beginning of `styles.css` to change the colors and spacing. Static text and navigation links are in `index.html`.

## Deploy to Vercel

Connect the repository to a Vercel project, or sign in and link the project using the Vercel CLI as needed, then run

```bash
vercel --prod
```

The `vercel.json` configuration uses the project root as the output directory. If the deployment domain changes, update the Open Graph URL and image URL in `index.html`.

## Verification Checklist

1. Open the site locally and confirm that the images and menu appear.
2. Check desktop and mobile layouts and navigation.
3. Open an order link and verify the phone number and product name in the message before sending it.
4. Review prices, contact details, and image credits before publishing.
