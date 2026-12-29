# NOIR — Luxury Monochromatic Fashion E-Commerce

[![Live on Netlify](https://img.shields.io/badge/Live%20Demo-Netlify-000000?style=for-the-badge&logo=netlify&logoColor=white)](https://noir-luxury-fashion.netlify.app/)
[![GitHub Repo](https://img.shields.io/badge/GitHub-NakshtraCodes%2Fnoir--luxury--fashion-181717?style=for-the-badge&logo=github&logoColor=white)](https://github.com/NakshtraCodes/noir-luxury-fashion)
[![React 19](https://img.shields.io/badge/React-19-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)](https://react.dev/)
[![Vite 8](https://img.shields.io/badge/Vite-8-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vite.dev/)

A minimalist, black-and-white luxury fashion e-commerce web application built with **React 19** and **Vite 8**. Designed around a high-fashion editorial aesthetic with smooth scroll-based header navigation, dedicated multi-page routes, live product search, category & size filtering, product detail pages, a persistent shopping bag & wishlist, and an interactive checkout flow.

## Live Deployment & Repository

- **Live Website (Netlify):** https://noir-luxury-fashion.netlify.app/
- **GitHub Repository:** https://github.com/NakshtraCodes/noir-luxury-fashion
- **Project Documentation:** [Project_Report.pdf](./Project_Report.pdf)

## Pages & Routes

- [`/`](https://noir-luxury-fashion.netlify.app/) — **Home Storefront**: Full-viewport editorial hero, announcement ticker, scroll-linked collection preview, styled stories lookbook, brand story & stats, and newsletter signup.
- [`/collections`](https://noir-luxury-fashion.netlify.app/collections) & [`/new-arrivals`](https://noir-luxury-fashion.netlify.app/new-arrivals) — **Catalogue Pages**: Curated 8-piece collection with category tabs, size filter pills (`XS`–`XL`), and price/newest sorting.
- [`/product/4`](https://noir-luxury-fashion.netlify.app/product/4) — **Product Detail Pages (`/product/:id`)**: Studio photography, composition/fit/care tabs, interactive size guide modal, wishlist toggle, and related pieces.
- [`/lookbook`](https://noir-luxury-fashion.netlify.app/lookbook) — **Editorial Lookbook**: Four Autumn / Winter 2026 visual chapters with direct links to featured garments.
- [`/about`](https://noir-luxury-fashion.netlify.app/about) — **Maison NOIR**: Brand philosophy pillars, sustainability metrics, and flagship atelier locations.
- [`/wishlist`](https://noir-luxury-fashion.netlify.app/wishlist) — **Saved Pieces**: `localStorage`-persisted wishlist with one-click Add to Bag.
- [`/checkout`](https://noir-luxury-fashion.netlify.app/checkout) — **Studio Checkout**: Full-page shipping & payment form with live order summary and order confirmation reference (also available inside the slide-over cart drawer).

## Key Features

- **Scroll-Based Header & Scroll-Spy**: Fixed glassmorphism navbar that smoothly scrolls to storefront sections on Home (`Collections`, `New Arrivals`, `Lookbook`, `About`) and routes to dedicated pages from subviews.
- **Live Search Overlay**: Instant filtering across product names, categories, and descriptions with category shortcut chips.
- **Persistent Bag & Wishlist**: Saved in `localStorage`, complete with free-shipping progress tracking over ₹5,000 and toast feedback.
- **Brand Info & Support Modals**: Interactive Size Guide measurement table, Shipping & Returns, Garment Care Guide, Stockists, FAQ, and Legal pages.

## Tech Stack

- **Frontend:** React 19, React Context API, History API SPA Routing
- **Build Tool:** Vite 8
- **Linting:** Oxlint (`0` warnings, `0` errors)
- **Styling:** Vanilla CSS design system with custom properties (`src/index.css`)
- **Typography:** Playfair Display, Cormorant Garamond, Inter (Google Fonts)
- **Hosting:** Netlify (`netlify.toml` with SPA fallback)

## Getting Started

```bash
git clone https://github.com/NakshtraCodes/noir-luxury-fashion.git
cd noir-luxury-fashion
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
