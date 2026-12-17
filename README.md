# Encore Supplies — Packaging Production & Supply Website

Production web application for **Encore Supplies**, showcasing engineered packaging formats across spirits, wine & beer, chocolates & confectionery, chilled ready meals, retail FMCG, and DTC e-commerce (from 500 units to 10M+ enterprise runs).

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
