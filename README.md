# SIGNAL-LOST (VYNM × VYPR)

**One house, two labels.** SIGNAL-LOST is the site/experience brand over two
apparel labels — **VYPR** (menswear, "The Strike", crimson `#D72638`) and
**VYNM** (womenswear, "The Lure", acid `#B6FF4D`). Full e-commerce storefront
built with Next.js, React, TypeScript, and Tailwind CSS.

**Brand architecture (locked, per the handoff brief):** unified shell with an
in-site VYPR↔VYNM toggle (`lib/brand.tsx`) that recolors the whole site via the
`--accent` CSS variable, swaps hero copy, and re-scopes the product set +
trending rail. Drop architecture: ranges **REBEL / MOLT / APEX** as shop filter
tabs; series SCRAWL/MURAL/SKIN/NOCTURNE (+ OMEN/HEX/MIRAGE coming soon); print
methods Embroidery/Puff Print/DTG/AOP. Every product carries `img: null` —
set a path and real photography renders automatically; placeholders never ship
to a public launch. Checkout is a marked **WIRE POINT** (`lib/checkout.ts`),
leaning Razorpay + CSV order export once the gateway is decided.

Dark / psychedelic / eerie aesthetic: film grain, scanlines, glitch typography, a custom cursor, and generated "distortion" product tiles (no external image assets required).

## Stack

- **Next.js 14** (App Router) + **React 18** + **TypeScript**
- **Tailwind CSS** for styling and the design-token system
- **Framer Motion** for animation
- Cart state via React context + `localStorage`

## Getting started

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
npm run start    # serve the production build
```

## Structure

```
app/
  layout.tsx            # global shell — grain, scanlines, cursor, nav, footer
  page.tsx              # homepage (hero, featured drop, categories, manifesto teaser)
  shop/page.tsx         # catalog grid + category filter (?c=tops|outerwear|headwear|accessories)
  shop/[slug]/page.tsx  # product detail (gallery, sizes, add-to-cart, related)
  build/page.tsx        # BUILD studio — the custom "build your own" experience
  cart/page.tsx         # cart + simulated checkout
  about/page.tsx        # brand manifesto / "The Transmission"
  lookbook/page.tsx     # editorial grid
components/             # Nav, Footer, Hero, ProductCard, ProductTile, CartDrawer, GlitchText, Cursor, ...
  builder/Builder.tsx  # the studio customizer (garment/art/color/size/placement)
  GarmentSilhouette.tsx# blank garment bases as inline SVG (no image assets)
  ArtGraphic.tsx       # renders a preset art piece by id, recolored
  BuildPreview.tsx     # garment + placed art — shared by studio and cart
lib/
  products.ts          # typed placeholder catalog (mirrors a real Stripe/Shopify shape)
  garments.ts          # blank customizable base garments + print zones + pricing
  artPresets.tsx       # curated preset art/graffiti registry (referenced by id)
  cart.tsx             # cart context + localStorage (catalog items AND custom builds)
  checkout.ts          # checkout seam — swap the mock for Stripe/Shopify later
```

## Build your own (the studio)

`/build` is a **curated** customizer, not open-ended design. A customer picks a
blank garment (`lib/garments.ts`), chooses body color and size, drops a piece of
**preset** art from the registry (`lib/artPresets.tsx`), and moves / resizes /
rotates / recolors it inside the garment's print zone. The result is added to the
cart as a one-off "custom build" line (`CustomBuild` in `lib/cart.tsx`) that
prices and checks out alongside catalog items.

By design there are **no image uploads** — everything is drawn from the archive.
Each art piece is inline SVG referenced by a string `id`, so a build serializes
cleanly to `localStorage`/cart and re-renders from the registry.

**Extending it later:**

- **More art / garments:** add entries to `lib/artPresets.tsx` or `lib/garments.ts` —
  the studio and cart pick them up automatically.
- **AI-generated art (future):** the art registry is the seam. A "describe what
  you want and we generate it" layer would produce art and register it beside the
  fixed presets (this needs a backend/image API, so it moves the project off the
  static-only host — see *Deploy* below).
- **Real print-on-demand:** replace `lib/garments.ts` with a live blanks catalog;
  send the `CustomBuild` payload to your fulfilment provider at checkout.

## Region pricing (India)

Visitors whose device timezone/locale indicates India see **market-tuned ₹
prices**; everyone else sees the USD list. The two lists are independent by
design (Indian street pricing, not FX conversion), and each audience only ever
sees its own numbers. Detection is client-side (`lib/currency.tsx`) so the
site stays fully static.

- **Edit INR prices:** the `PRODUCT_INR` / `GARMENT_INR` tables and
  `PRINT_SURCHARGE` / `SHIPPING` in `lib/currency.tsx` (paise; keyed by id).
- **USD prices:** stay on the products/garments themselves, as before.
- **Preview either view:** append `?cur=inr` or `?cur=usd` to any URL —
  persists for that browser session.

## Deploy (static)

The site builds to a fully static `out/` folder (`output: "export"`), so any
static host works — no server runtime needed.

**Cloudflare Pages / Netlify / GitHub Pages settings:**

| Setting | Value |
| --- | --- |
| Build command | `npm run build` |
| Build output directory | `out` |
| Node version | 18+ |

Connect the GitHub repo, use the settings above, and deploy. Every push to
`main` rebuilds and republishes automatically.

## Going live (later)

- **Products:** replace `lib/products.ts` with a fetch from Stripe Products or Shopify — the UI consumes the same `Product` shape, so nothing else changes.
- **Payments:** replace the body of `startCheckout` in `lib/checkout.ts` with a Stripe Checkout Session (or Shopify cart handoff). The cart UI already calls this seam.
- **Imagery:** each `ProductTile` slot is where real photography drops in.

## Brand notes

- Palette: `void` (#0a0a0b) base, `bone` (#e8e8e6) text, `ultra` (ultraviolet) + `acid` (green) psychedelic accents, `blood` red secondary.
- Type: IBM Plex Mono (UI/labels) + Space Grotesk (display).
- Everything respects `prefers-reduced-motion` and is mobile-first responsive.
