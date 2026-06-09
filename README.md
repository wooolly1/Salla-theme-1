# Jawhara — جوهرة

A luxury **Salla Twilight** theme crafted for **jewelry stores**. Elegant gold
accents on a charcoal-and-ivory canvas, `Playfair Display` display type, full
RTL/LTR + Arabic/English support, and home-page sections built specifically for
showcasing fine jewelry.

> Built on Salla's [Twilight](https://docs.salla.dev/845904f0) theme engine and
> ready to upload through the Salla Partners Portal / Salla CLI.

---

## ✨ Features

- **Jewelry-first home page** — configurable hero banner, featured collections
  grid, curated products showcase, trust badges, and testimonials.
- **Luxury design system** — gold (`#C9A24B`) + charcoal palette, serif display
  headings, soft shadows, hover micro-interactions.
- **Bilingual & RTL-ready** — Arabic and English locale files (`src/locales`).
- **Salla web components** — uses `salla-products-list`, `salla-add-product-button`,
  `salla-cart-summary`, `salla-menu`, `salla-search`, and more.
- **Merchant-customizable** — theme settings and component fields exposed through
  `twilight.json` (sticky/dark header, image zoom, certificate badge, etc.).
- **Tailwind + SCSS** build via Webpack.

## 🗂 Project structure

```
twilight.json              Theme manifest (name, features, settings, components)
package.json               Dependencies & build scripts
webpack.config.js          Asset bundling
tailwind.config.js         Design tokens (gold/charcoal palette, fonts)
postcss.config.js
src/
├── assets/
│   ├── images/            placeholder.svg + theme images
│   ├── js/                app.js · home.js · product.js
│   └── styles/            app.scss + component/page partials
├── locales/               ar.json · en.json (jawhara.* keys)
└── views/
    ├── layouts/master.twig
    ├── pages/             index, cart, thank-you, page-single,
    │                      product/index, product/single
    ├── components/
    │   ├── header/header.twig
    │   ├── footer/footer.twig
    │   └── home/          hero-slider, featured-collections,
    │                      products-showcase, trust-badges, testimonials
    └── partials/          breadcrumbs.twig
```

## 🚀 Getting started

Requires Node.js and the [Salla CLI](https://docs.salla.dev/421877m0).

```bash
# 1. Install the Salla CLI (once)
npm install -g @salla.sa/cli

# 2. Authenticate
salla login

# 3. Install theme dependencies
npm install

# 4. Build the assets
npm run development      # or: npm run watch   (rebuild on change)

# 5. Live-preview against your store
salla theme preview

# 6. When ready, publish to your Salla partner account
salla theme publish
```

### Build scripts

| Script | Description |
| ------ | ----------- |
| `npm run watch` | Development build, rebuilds on file change |
| `npm run development` | One-off development build |
| `npm run production` | Minified production build |

## 🎨 Customizing

- **Colors & fonts** → `tailwind.config.js` and the `:root` variables in
  `src/views/layouts/master.twig`.
- **Copy / translations** → `src/locales/ar.json` and `src/locales/en.json`.
- **Home sections** → edit the `components` array in `twilight.json`; each entry
  maps to a Twig file under `src/views/components/home/`.
- **Theme settings** (toggles merchants see in the dashboard) → the `settings`
  array in `twilight.json`.

## 📤 Uploading as a developer

1. Build for production: `npm run production`.
2. Make sure `twilight.json` has your final `name`, `author_email`, and
   `repository`.
3. Run `salla theme publish` (or upload via the Salla Partners Portal). The CLI
   validates the manifest and pushes the theme to your partner account, where you
   can submit it for review or apply it to a store.

## 📝 License

MIT
