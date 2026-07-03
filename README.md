# Crunchy Bites — Angular Fast-Food Restaurant Website

A modern, responsive, component-based Angular website inspired by premium fast-food brands. It includes lazy-loaded feature modules, Angular Router, service-based state management, responsive SCSS, sample menu data, cart calculations, theme toggle, toasts, loading spinner, forms with validation and SEO-friendly page titles.

## Features

- Homepage with animated hero, offers strip, featured product cards and CTAs
- Responsive navbar with hamburger menu, cart count, login button and dark/light mode toggle
- Menu page with categories, search and filter
- Product details with image gallery, nutrition, ingredients, quantity selector and reviews
- Shopping cart with quantity updates, remove, subtotal, GST and delivery calculation
- Offers page with coupon section and promotional cards
- About page with story, mission/vision, highlights and team
- Contact page with validated reactive form, store details and Google Maps embed
- Lazy-loaded feature modules and shared reusable components

## Project Structure

```text
src/app
├── core
│   ├── guards
│   ├── models
│   └── services
├── shared
│   └── components
│       ├── navbar
│       ├── footer
│       ├── product-card
│       ├── search-bar
│       ├── loading-spinner
│       └── toast
└── features
    ├── home
    ├── menu
    ├── product-details
    ├── cart
    ├── offers
    ├── about
    └── contact
```

## Run Locally

This project targets Angular 22 (latest at generation time), which requires Node.js 22.22.3 or newer. If you use `nvm`:

```bash
nvm use
npm install
npm start
```

Then open `http://localhost:4200`.

## Build

```bash
npm run build
```

## Notes

Food photography uses Unsplash image URLs and the Contact page includes a Google Maps iframe. The website remains functional if external assets are unavailable, but images/maps require network access.
