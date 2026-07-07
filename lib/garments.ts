/**
 * Blank customizable base garments for the BUILD experience.
 *
 * These are the raw canvases a customer drops preset art onto in the studio
 * (`/build`). They deliberately mirror the shape conventions of the fixed
 * catalog in `products.ts` (same `Category`, cents pricing, size arrays, brand
 * palette) so the two systems feel like one store and a real print-on-demand
 * backend can replace this file without touching the UI.
 *
 * Everything renders as inline SVG (see `components/GarmentSilhouette.tsx`) —
 * no external image assets, matching the rest of the site.
 */

import type { Category } from "./products";

/** Which silhouette `GarmentSilhouette` should draw. */
export type GarmentShape =
  | "tee"
  | "longsleeve"
  | "hoodie"
  | "shell"
  | "vest"
  | "cap"
  | "beanie"
  | "tank"
  | "bucket"
  | "tote";

/**
 * The rectangular area on a garment where art may be placed, expressed as
 * fractions (0–1) of the garment's 400×480 SVG viewBox. The builder positions
 * art relative to this zone, so art can never wander off the printable surface.
 */
export interface PrintZone {
  x: number;
  y: number;
  w: number;
  h: number;
}

export interface Garment {
  id: string;
  name: string;
  shape: GarmentShape;
  category: Category;
  /** base price in minor units (cents), before any custom-print surcharge */
  basePrice: number;
  /** eerie one-liner shown in the studio */
  tagline: string;
  sizes: string[];
  /** selectable garment body colors (hex from the brand palette) */
  colorways: string[];
  printZone: PrintZone;
}

const APPAREL = ["XS", "S", "M", "L", "XL", "XXL"];
const ONE = ["OS"];

/** Extra charged once when any art is applied to a build. */
export const CUSTOM_PRINT_SURCHARGE = 1000; // $10.00

// Dark-forward palette pulled from tailwind.config.ts brand tokens.
const BODY_DARK = ["#0a0a0b", "#1a1a1d", "#2a2a2f", "#e8e8e6", "#8b1a1a", "#a855f7"];
const BODY_ACCENTS = ["#0a0a0b", "#1a1a1d", "#2a2a2f", "#e8e8e6", "#a855f7", "#22d3ee", "#7cff5a"];

export const GARMENTS: Garment[] = [
  {
    id: "blank-tee",
    name: "BLANK TEE",
    shape: "tee",
    category: "tops",
    basePrice: 5500,
    tagline: "The empty channel. Fill it.",
    sizes: APPAREL,
    colorways: BODY_DARK,
    printZone: { x: 0.32, y: 0.3, w: 0.36, h: 0.34 },
  },
  {
    id: "blank-longsleeve",
    name: "BLANK LONGSLEEVE",
    shape: "longsleeve",
    category: "tops",
    basePrice: 7500,
    tagline: "More surface for the signal.",
    sizes: APPAREL,
    colorways: BODY_DARK,
    printZone: { x: 0.34, y: 0.28, w: 0.32, h: 0.32 },
  },
  {
    id: "blank-hoodie",
    name: "BLANK HOOD",
    shape: "hoodie",
    category: "tops",
    basePrice: 13500,
    tagline: "Heavyweight void. Print the noise.",
    sizes: APPAREL,
    colorways: BODY_DARK,
    printZone: { x: 0.34, y: 0.34, w: 0.32, h: 0.28 },
  },
  {
    id: "blank-shell",
    name: "BLANK SHELL",
    shape: "shell",
    category: "outerwear",
    basePrice: 30000,
    tagline: "Sealed canvas for the storm.",
    sizes: APPAREL,
    colorways: BODY_ACCENTS,
    printZone: { x: 0.36, y: 0.36, w: 0.28, h: 0.24 },
  },
  {
    id: "blank-vest",
    name: "BLANK VEST",
    shape: "vest",
    category: "outerwear",
    basePrice: 20000,
    tagline: "Between the frames.",
    sizes: APPAREL,
    colorways: BODY_ACCENTS,
    printZone: { x: 0.36, y: 0.32, w: 0.28, h: 0.26 },
  },
  {
    id: "blank-cap",
    name: "BLANK CAP",
    shape: "cap",
    category: "headwear",
    basePrice: 4500,
    tagline: "Front panel. One glyph.",
    sizes: ONE,
    colorways: BODY_ACCENTS,
    printZone: { x: 0.34, y: 0.28, w: 0.32, h: 0.16 },
  },
  {
    id: "blank-beanie",
    name: "BLANK BEANIE",
    shape: "beanie",
    category: "headwear",
    basePrice: 4000,
    tagline: "Cover the receiver.",
    sizes: ONE,
    colorways: BODY_ACCENTS,
    printZone: { x: 0.37, y: 0.44, w: 0.26, h: 0.18 },
  },
  {
    id: "blank-tank",
    name: "BLANK TANK",
    shape: "tank",
    category: "tops",
    basePrice: 4800,
    tagline: "Less fabric. More signal.",
    sizes: APPAREL,
    colorways: BODY_DARK,
    printZone: { x: 0.34, y: 0.3, w: 0.32, h: 0.32 },
  },
  {
    id: "blank-bucket",
    name: "BLANK BUCKET",
    shape: "bucket",
    category: "headwear",
    basePrice: 5200,
    tagline: "Shade for the surveilled.",
    sizes: ONE,
    colorways: BODY_ACCENTS,
    printZone: { x: 0.37, y: 0.34, w: 0.26, h: 0.16 },
  },
  {
    id: "blank-tote",
    name: "BLANK TOTE",
    shape: "tote",
    category: "accessories",
    basePrice: 3500,
    tagline: "Carry the dead air.",
    sizes: ONE,
    colorways: BODY_ACCENTS,
    printZone: { x: 0.32, y: 0.44, w: 0.36, h: 0.28 },
  },
];

export function getGarment(id: string): Garment | undefined {
  return GARMENTS.find((g) => g.id === id);
}
