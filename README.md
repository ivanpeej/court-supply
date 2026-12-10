# Court Supply

A React + TypeScript e-commerce frontend built for Mini Project 2 (AIM-FSDAI).

## Product

Court Supply is a responsive, multi-brand pickleball equipment storefront featuring paddles, bags, balls, and accessories from Franklin, JOOLA, Selkirk, and Vatic Pro. It is a standalone academic frontend demonstration, separate from the Capstone project.

## Tech Stack

- React + TypeScript — component-based UI and typed data structures
- Zustand — shared shopping bag state and localStorage persistence
- shadcn/ui (Base UI, Nova preset) — UI components
- Tailwind CSS — responsive styling
- React Router DOM — client-side navigation and dynamic product routes
- Vite — development server and production bundling
- ESLint — code quality checks

## Pages

| Page | Route | Description |
| --- | --- | --- |
| Product Listing | `/` | Browse 12 products with category navigation, brand filtering, search, price sorting, and add-to-bag actions. |
| Product Detail | `/product/:id` | View product photography, descriptions, prices, specifications, quantity controls, and related products. |
| Cart (Shopping Bag) | `/cart` | View selected products, update quantities, remove items, clear the bag, and view the calculated subtotal. |

## Setup

With Node.js and npm installed, run these commands in the project root:

```bash
npm install
npm run dev
```

Open the local URL printed by Vite in your browser.

### Verification

```bash
npm run build
npm run lint
```

## Screenshots

<!-- Replace these placeholders with the final screenshots before submission. Confirm rights to publicly reproduce any third-party photography shown. -->

### Product Listing

<!-- ![Product listing](screenshots/product-listing.png) -->

### Product Detail

<!-- ![Product detail](screenshots/product-detail.png) -->

### Cart (Shopping Bag)

<!-- ![Shopping bag](screenshots/cart.png) -->

## Academic Disclaimer and Image Credits

Court Supply is an independent academic demonstration, not an operational e-commerce business. Prices are illustrative; purchases and payments are unavailable. The project is not affiliated with or endorsed by the featured brands. Product trademarks and imagery belong to their respective rights holders.

See [Product Sources](PRODUCT_SOURCES.md) and [Image Credits](IMAGE_CREDITS.md) for the catalog references and photograph source records. Public redistribution rights for the third-party product photographs have not been established; attribution is not a substitute for permission.

<!-- Once deployed and verified, add a 'Live Demo' section with the actual Vercel URL. -->
