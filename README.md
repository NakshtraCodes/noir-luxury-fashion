# NOIR — Luxury Monochromatic Fashion E-Commerce

A minimalist, black-and-white luxury fashion e-commerce web application built with **React 19** and **Vite 8**. Designed around an editorial aesthetic with smooth scroll-based navigation on the home storefront, dedicated multi-page routes, live product search, category & size filtering, product detail pages, a persistent shopping bag & wishlist, and a complete checkout flow.

## Live Deployment

> **Netlify URL:** _Pending deployment — will be updated immediately after Netlify deploy_

## Pages & Routes

- `/` — **Home Storefront**: Full-viewport editorial hero, announcement ticker, filterable collection preview, styled stories lookbook, brand story & stats, and newsletter signup.
- `/collections` & `/new-arrivals` — **Catalogue Pages**: Expanded 8-piece collection with category tabs, size filter pills (`XS`–`XL`), and price/newest sorting.
- `/product/:id` — **Product Detail Page**: Studio imagery, composition/fit/care tabs, size guide modal, wishlist toggle, and related pieces.
- `/lookbook` — **Editorial Lookbook**: Four Autumn / Winter 2026 visual chapters with direct links to featured garments.
- `/about` — **Maison NOIR**: Brand philosophy pillars, sustainability metrics, and flagship atelier locations.
- `/wishlist` — **Saved Pieces**: `localStorage`-persisted wishlist with one-click move-to-bag.
- `/checkout` — **Studio Checkout**: Full-page shipping & payment form with live order summary and confirmation reference (also available inside the slide-over cart drawer).

## Tech Stack

- **Frontend:** React 19, React Context API, History API SPA Routing
- **Build Tool:** Vite 8
- **Linting:** Oxlint
- **Styling:** Vanilla CSS with custom properties (`src/index.css`)
- **Typography:** Playfair Display, Cormorant Garamond, Inter (Google Fonts)
- **Hosting Config:** Netlify (`netlify.toml`)

## Getting Started

```bash
npm install
npm run dev
```

### Build & Lint

```bash
npm run lint
npm run build
npm run preview
```

## Project Structure

```text
├── public/
│   ├── favicon.svg        # Monochromatic NOIR monogram icon
│   ├── hero.jpg           # Editorial hero photography
│   └── p1.jpg – p5.jpg    # Curated product photography
├── src/
│   ├── components/        # Navbar, Hero, Ticker, ProductsSection, SearchModal, CartDrawer, InfoModal, Footer
│   ├── context/           # Cart & wishlist state with localStorage persistence
│   ├── data/              # Product catalogue & brand info content
│   ├── pages/             # CollectionsPage, ProductDetailPage, LookbookPage, AboutPage, WishlistPage, CheckoutPage
│   ├── App.jsx            # SPA router, scroll-spy, and layout orchestration
│   ├── index.css          # Monochromatic design system
│   └── main.jsx           # Application entry point
├── netlify.toml           # Netlify build & SPA redirect configuration
├── Project_Report.pdf     # Academic project report
├── index.html
├── package.json
└── vite.config.js
```
