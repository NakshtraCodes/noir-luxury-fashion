# NOIR — Luxury Monochromatic Fashion E-Commerce

A minimalist, black-and-white luxury fashion e-commerce web application built with **React 19** and **Vite 8**. Designed around an editorial aesthetic with smooth scroll-based navigation, live product search, category filtering, product quick-view modals, a persistent shopping bag, and an interactive checkout flow.

## Live Deployment

> **Netlify URL:** _Pending deployment — will be updated immediately after Netlify deploy_

## Features

- **Scroll-Based Header & Scroll-Spy Navigation**: Fixed glassmorphism navbar with smooth scrolling to **Collections**, **New Arrivals**, **Lookbook**, and **About**, plus active-section highlighting and mobile drawer menu.
- **Interactive Product Catalogue**: Filter by *All*, *New Arrivals*, *Tops*, *Bottoms*, *Outerwear*, *Tailoring*, *Dresses*, and *Sale*, with quick-size selection, wishlist toggling, and hover quick-add.
- **Live Search Overlay**: Instant filtering across product names, categories, and descriptions with category shortcut chips.
- **Product Detail Modal**: High-contrast editorial modal with full garment descriptions, size selection, and keyboard `Escape` support.
- **Editorial Lookbook Grid**: Clickable styled stories (*Evening Wear*, *Power Dressing*, *Outerwear*) that jump directly to the matching product category.
- **Persistent Cart & Checkout Drawer**: Slide-over bag backed by `localStorage` with quantity controls, free-shipping progress above ₹5,000, and a complete simulated checkout & order confirmation flow.
- **Brand Info & Support Modals**: Interactive Size Guide table, Shipping & Returns, Garment Care Guide, Stockists, FAQ, and Legal pages.
- **Project Documentation**: Includes [Project_Report.pdf](./Project_Report.pdf) documenting the architecture and design.

## Tech Stack

- **Frontend:** React 19, React Context API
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
│   ├── components/        # Navbar, Hero, Ticker, ProductsSection, SearchModal, CartDrawer, etc.
│   ├── context/           # Cart & wishlist state with localStorage persistence
│   ├── data/              # Product catalogue & brand info modals
│   ├── App.jsx            # Scroll-spy, section navigation, and layout orchestration
│   ├── index.css          # Monochromatic design system
│   └── main.jsx           # Application entry point
├── netlify.toml           # Netlify build & SPA redirect configuration
├── Project_Report.pdf     # Academic project report
├── index.html
├── package.json
└── vite.config.js
```
