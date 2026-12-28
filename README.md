# Encore Supplies — Packaging Sourcing & Specification Website

Web application for **Encore Supplies**, a packaging sourcing and specification intermediary. The catalogue and hypothetical briefs help buyers define requirements; they are not confirmed supplier offers, production capacity, certifications, customer evidence or completed deliveries. MOQ, supplier, site, drawing, sample, tooling, tests, certificates, freight responsibility and landed price must be confirmed for each SKU and quote.

## Local Development

```bash
npm install
npm start
```

The server listens on `PORT` (default `8080`).

## Updating Product & Sample Photography

All packaging visuals live in `public/images/` and are referenced in `public/data.js`:
- `hero-packaging.jpg`
- `whiskey-tube.jpg`
- `craft-beer.jpg`
- `wine-spirits.jpg`
- `chocolate-box.jpg`
- `ready-meal.jpg`
- `ecommerce-mailer.jpg`
- `fmcg-pouches.jpg`
- `cosmetics-wellness.jpg`
- `enterprise-hall.jpg`

To swap in Anna's physical sample photos, replace any image file in `public/images/` or add new images and update the corresponding entry in `public/data.js`.

## Commercial Contact Configuration

Contact details (`anna.encorement@gmail.com` and `+44 7917 016978`) are configured in `public/data.js` and `public/index.html`.
