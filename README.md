# ANON: storefront design preview

Perfume store preview for a client design review. Names, stories, notes and prices come from the ANON brand deck. The free-shipping threshold, help text, reviews and video slots are placeholders, and the wear chart is illustrative.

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
| Home | Two-slide hero with turning bottles and pause, product carousel with tabs, arched panels for Things You Feel Later, a bottle that turns as you scroll through opening, heart and base, day and evening switch for The Luxury Collection, community video slots, newsletter |
| Header | Rotating announcement bar, mega menu with image previews, search, account, wishlist, bag |
| Shop | Collection and time-of-day filters, sorting |
| Product | Drag-to-turn 360° view, zoom, mood film, size and quantity, accordions, wear chart where the deck lists notes, related products, sticky add to bag |
| Extras | Four-question scent quiz, build-your-own set of three, scripted chat helper |

Not connected yet: checkout and payments, accounts, email sign-up, reviews, a real chat tool, a product database.

## Changing the content

- Products, prices, notes and colours: `app/src/data.js`
- Colour and type tokens: top of `app/src/styles/base.css`
- Logo: `app/src/Logo.jsx` (traced from the deck; replace with the official file)
- Images: replace the files in `app/public/img` with final photography (same names)

## Images and video

Everything the site shows is stored inside the app. Bottle images are cut out or composed from the deck's bottle artwork. The 360° frames and turning videos are 3D renders: the front is the deck artwork, the sides and back are a reconstruction, so replace them with real product spins before launch. Lifestyle photos and clips come from the deck's mood boards; confirm the usage rights before the site goes public.
