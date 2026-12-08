# Overstay: storefront design preview

Concept perfume store made for a client design review. Brand name, products, prices, offers and wear data are placeholders.

## Run it

```bash
npm --prefix app run dev
```

Open http://localhost:5190

## Build for hosting

```bash
npm --prefix app run build
```

Upload the `app/dist` folder to any static host (Netlify, Vercel, or your own server). Routes use `#`, so no server rewrite rules are needed.

## What is in it

| Area | Features |
| --- | --- |
| Home | Video hero with campaign slides and pause, product carousel with tabs, scroll-driven wear timeline, scent families, gift edit, community video slots, newsletter |
| Header | Rotating announcement bar, mega menu with image previews, search, account, wishlist, bag |
| Shop | Format and family filters, stock toggle, sorting |
| Product | Zoom, 360° drag view, size and quantity, accordions, wear chart, related products, sticky add to bag |
| Extras | Four-question scent quiz, build-your-own set of three, scripted chat helper |

Not connected yet: checkout and payments, accounts, email sign-up, reviews, a real chat tool, a product database.

## Putting in the client's brand

- Products, prices, notes and colours: `app/src/data.js`
- Colour and type tokens: top of `app/src/styles/base.css`
- Images: replace the files in `app/public/img` with the client's photography (same names)

## Images and video

Everything the site shows is stored inside the app: product images and 360° frames in `app/public/img`, the hero and product clips in `app/public/video`. They are placeholder renders made for this preview.
