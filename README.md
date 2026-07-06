# VYNMXVYPR

**Apparel for the signal-lost.** A dark, tech-forward streetwear label — full e-commerce storefront built with Next.js, React, TypeScript, and Tailwind CSS.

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
  cart/page.tsx         # cart + simulated checkout
  about/page.tsx        # brand manifesto / "The Transmission"
  lookbook/page.tsx     # editorial grid
components/             # Nav, Footer, Hero, ProductCard, ProductTile, CartDrawer, GlitchText, Cursor, ...
lib/
  products.ts          # typed placeholder catalog (mirrors a real Stripe/Shopify shape)
  cart.tsx             # cart context + localStorage persistence
  checkout.ts          # checkout seam — swap the mock for Stripe/Shopify later
```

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
