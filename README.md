# e-plantShopping — Paradise Nursery (IBM Final Project)

Paradise Nursery (e-plantShopping) is a simple shopping front-end built as a final project for an IBM coursework. The app lets users browse indoor plants, add them to a cart, and adjust quantities before checkout.

## Features

- Landing page with background image, company name, and a **Get Started** button
- Product listing with **3+ categories** and **6+ unique plants**
- **Add to Cart** disables after the product is added
- Header with navigation (**Home / Plants / Cart**) and a cart icon that shows the **dynamic total item count**
- Cart page with:
  - Total number of plants in the cart
  - Total cost
  - Increase/decrease quantity per plant
  - Remove item
  - Checkout button that shows **"Coming Soon"**
  - Continue shopping link back to the product listing

## Tech Stack

- React + Vite
- React Router (HashRouter)
- Redux Toolkit + React Redux

## Pages

- `/` — Landing
- `/products` — Product Listing
- `/cart` — Shopping Cart

## Getting Started

Install dependencies:

```bash
npm install
```

Run locally:

```bash
npm run dev
```

Build for production:

```bash
npm run build
```

Lint:

```bash
npm run lint
```

## Deployment (GitHub Pages)

This project uses `HashRouter`, which works well on GitHub Pages without server-side routing configuration. Deploy the `dist/` output to GitHub Pages (for example, via a GitHub Actions workflow).
