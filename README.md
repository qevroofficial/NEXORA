# NEXORA — Technology, Refined.

A premium, responsive static consumer-technology concept storefront created as a portfolio project by QEVRO.

## Experience map

- `index.html` — Product-led brand homepage
- `shop.html` — Searchable, filterable and sortable concept catalogue
- `category.html?category=mobile|audio|wearables|home` — Category-led collection views
- `product.html?id=...` — Product concept detail pages
- `compare.html` — Side-by-side category and indicative-price comparison (no invented technical specifications)
- `wishlist.html` — Browser-local saved concepts
- `cart.html` — Browser-local demonstration bag; no checkout
- `about.html` — Brand philosophy
- `innovation.html` — Design and technology principles
- `lookbook.html` — Editorial visual index
- `support.html` and `faq.html` — Support information and FAQs
- `contact.html` — Client-side validated contact demonstration
- `shipping-returns.html`, `privacy.html`, `terms.html` — Transparent concept policies
- `404.html` — Branded not-found experience

## Functionality

- Responsive navigation and shared site shell
- Product search, category filters and deterministic price sorting
- Product concept detail pages and finish/quantity selection
- Browser-local shopping bag, saved list and comparison shortlist
- Cart quantity management, removal and subtotal calculation
- FAQ accordions, contact and newsletter demo validation
- Keyboard focus visibility and reduced-motion support
- Sitemap and robots discovery
- GitHub Actions workflow for GitHub Pages deployment

## Run locally

No package installation or build step is required. Serve the repository root with any static web server:

```bash
python -m http.server 8000
```

Then open `http://localhost:8000`.

## Deployment

The `.github/workflows/pages.yml` workflow publishes the repository root to GitHub Pages on pushes to `main`. In repository Settings → Pages, select **GitHub Actions** as the build and deployment source if it is not already configured.

Expected project URL: https://qevroofficial.github.io/NEXORA/

## Brand system

- Graphite: `#111418`
- Deep charcoal: `#1B2026`
- Titanium: `#AEB6BE`
- Cool white: `#F3F5F6`
- Electric blue: `#397BFF`
- Muted steel: `#69737D`

## Concept and commerce disclosure

NEXORA is a fictional concept brand. Product names, images, descriptions and prices are illustrative. No technical specifications, certifications, battery performance, compatibility, reviews, stock or product availability are verified. The bag, wishlist and comparison are front-end demonstrations. There is no live payment, order fulfilment, mailing list, customer-support inbox, customer account or commerce backend. Contact and newsletter forms do not transmit or store submissions.

Product photography is loaded from Unsplash URLs. Google Fonts are loaded from Google Fonts.
